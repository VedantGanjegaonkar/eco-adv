'use client'

import { useEffect, useId, useRef, useState } from 'react'
import { useTranslations } from 'next-intl'
import { whatsAppLink } from '@/lib/content'
import { addDays, formatDay, formatRange, monthShort, weekdayShort } from '@/lib/dates'
import { weekendBookingMessage, type Batch, type WeekendProgramme } from '@/lib/treks'

const chip =
  'flex-none cursor-pointer rounded-full border px-2.5 py-1.5 text-[13px] font-semibold whitespace-nowrap transition-colors lg:px-3 lg:text-[14px]'
const chipIdle = `${chip} border-moss-150 bg-cream text-forest-800 hover:border-forest-800`
const chipOn = `${chip} border-forest-800 bg-forest-800 text-cream`

const seatsLine = 'text-[13px] font-semibold text-ember-800 lg:text-[14px]'
const factLabel = 'text-[10px] font-semibold tracking-[.16em] text-moss-500 uppercase'

/** “B1 · 3–4 Oct” — or, on phones when every batch shares a month, “B1 · 3–4”
 *  with the month carried once by the row label, so four chips fit one row. */
function ChipText({ batch: b, short }: { batch: Batch; short: boolean }) {
  const from = addDays(b.day1, 0)
  const to = addDays(b.day1, 1)
  const full = `${b.id} · ${formatRange(from, to)}`
  if (!short) return <>{full}</>
  return (
    <>
      <span className="lg:hidden">
        {b.id} · {from.getUTCDate()}–{to.getUTCDate()}
      </span>
      <span className="hidden lg:inline">{full}</span>
    </>
  )
}

/** The batch picker, the “Detailed timeline” button and the native <dialog>
 *  it opens. With one batch the picker collapses to its dates and departs
 *  line, on the page and in the dialog; with more, chips pick the batch and
 *  re-date every day block. The dialog handles Escape and focus itself and
 *  clicking the backdrop closes it too. The button is solid on both layouts
 *  with a lifted shadow, so it reads as the action here rather than a quiet
 *  link. A batch's seat count (“8 seats only”, or “5 of 8 booked · 3 left”
 *  once `booked` is set) shows in the dialog under the chosen batch, and in
 *  the single-batch header; with several batches the header shows only the
 *  chips and when they leave and come back (the booking terms carry the
 *  batch size). On phones the
 *  page shows a single row of facts — dates, price, seats — and a flat
 *  button instead, so the header reads calmly before the photos. */
export default function TimelineDialog({ programme: p }: { programme: WeekendProgramme }) {
  const t = useTranslations('treksPage.timeline')
  const ref = useRef<HTMLDialogElement>(null)
  const headingId = useId()
  const { timeline } = p
  const [batchIndex, setBatchIndex] = useState(0)
  const [isOpen, setIsOpen] = useState(false)
  const batch = timeline.batches[batchIndex]
  const single = timeline.batches.length === 1

  // Lock page scroll while the dialog is up (native <dialog> does not).
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  const open = (index = batchIndex) => {
    setBatchIndex(index)
    setIsOpen(true)
    ref.current?.showModal()
  }
  const close = () => ref.current?.close()

  const days = timeline.blocks.map((b) => b.day)
  const leaves = (b: Batch) => addDays(b.day1, Math.min(...days) - 1)
  const back = (b: Batch) => addDays(b.day1, Math.max(...days) - 1)
  const departsLine = (b: Batch) => t('departsLine', { from: formatDay(leaves(b)), to: formatDay(back(b)) })
  const seatsText = (seats: NonNullable<Batch['seats']>) =>
    seats.booked === undefined
      ? t('seatsOnly', { total: seats.total })
      : t('seatsLine', { booked: seats.booked, total: seats.total, left: seats.total - seats.booked })
  const dates = (b: Batch) => formatRange(addDays(b.day1, 0), addDays(b.day1, 1))
  // With several batches the header shows when they leave and come back: one
  // line by weekday when every batch keeps the same days (“Departs Fri night
  // · back Mon morning”), else one dated line per batch — a holiday batch
  // that runs midweek must not read like the others.
  const sameDays = timeline.batches.every(
    (b) =>
      weekdayShort(leaves(b)) === weekdayShort(leaves(timeline.batches[0])) &&
      weekdayShort(back(b)) === weekdayShort(back(timeline.batches[0])),
  )
  const departsSummary = sameDays
    ? [
        t('departsLine', {
          from: weekdayShort(leaves(timeline.batches[0])),
          to: weekdayShort(back(timeline.batches[0])),
        }),
      ]
    : timeline.batches.map((b) => `${dates(b)}: ${departsLine(b)}`)

  const firstMonth = monthShort(addDays(timeline.batches[0].day1, 0))
  const sameMonth = timeline.batches.every(
    (b) => monthShort(addDays(b.day1, 0)) === firstMonth && monthShort(addDays(b.day1, 1)) === firstMonth,
  )
  const monthTag = sameMonth && !single ? <span className="lg:hidden"> · {firstMonth}</span> : null
  const filling = timeline.batches.flatMap((b) => (b.seats ? [{ ...b, seats: b.seats }] : []))
  const label = t('batchesLabel', { count: timeline.batches.length })
  // Phones show one row of facts — dates · price · seats. Seats fit that row
  // only while every batch has the same size and none has started filling;
  // otherwise the seats column is dropped.
  const uniformSeats =
    filling.length === timeline.batches.length &&
    filling.every((b) => b.seats.booked === undefined && b.seats.total === filling[0].seats.total)
      ? filling[0].seats.total
      : null

  return (
    <div className="lg:text-right">
      {/* Phones: one quiet row of facts instead of label, chips and seat lines */}
      <dl
        className={`m-0 grid border-y border-line lg:hidden ${
          uniformSeats === null ? 'grid-cols-[1.4fr_1fr]' : 'grid-cols-[1.45fr_1fr_.7fr]'
        }`}
      >
        <div className="py-4 pr-3">
          <dt className={factLabel}>{label}</dt>
          {timeline.batches.map((b) => (
            <dd key={b.id} className="m-0 mt-1.5 flex items-baseline gap-2">
              <span className="text-[11px] font-semibold tracking-[.08em] text-moss-500">{b.id}</span>
              <span className="font-serif text-[18px] leading-[1.2] text-forest-950">{dates(b)}</span>
            </dd>
          ))}
        </div>
        <div className="border-l border-line px-3 py-4">
          <dt className={factLabel}>{t('factPrice')}</dt>
          <dd className="m-0 mt-1.5 font-serif text-[24px] leading-none text-forest-950">{p.price}</dd>
          <dd className="m-0 mt-1.5 text-[12px] leading-[1.35] text-ink-soft">{t('factPriceSub')}</dd>
        </div>
        {uniformSeats !== null && (
          <div className="border-l border-line py-4 pl-3">
            <dt className={factLabel}>{t('factSeats')}</dt>
            <dd className="m-0 mt-1.5 font-serif text-[24px] leading-none text-forest-950">{uniformSeats}</dd>
            <dd className="m-0 mt-1.5 text-[12px] leading-[1.35] text-ink-soft">{t('factSeatsSub')}</dd>
          </div>
        )}
      </dl>
      {!single && (
        <div className="mt-2.5 text-[13px] leading-[1.5] text-ink-soft lg:hidden">
          {departsSummary.map((line) => (
            <p key={line} className="m-0">
              {line}
            </p>
          ))}
        </div>
      )}

      <div className="hidden lg:block">
        <div className="text-[11px] tracking-[.14em] text-moss-500 uppercase lg:text-[12px]">
          {label}
          {monthTag}
        </div>
        {single ? (
          <>
            <p className="mt-0.5 mb-0 font-serif text-[22px] leading-[1.15] text-forest-950 lg:mt-1 lg:text-[28px]">
              {dates(batch)} {addDays(batch.day1, 0).getUTCFullYear()}
            </p>
            <p className="mt-0.5 mb-0 text-[14px] text-ink-soft lg:mt-1 lg:text-[15px]">{departsLine(batch)}</p>
            {batch.seats && <p className={`mt-1 mb-0 ${seatsLine} lg:mt-1.5`}>{seatsText(batch.seats)}</p>}
          </>
        ) : (
          <>
            <div className="-mx-5 mt-2 flex gap-2 overflow-x-auto px-5 lg:mx-0 lg:flex-wrap lg:justify-end lg:overflow-visible lg:px-0">
              {timeline.batches.map((b, i) => (
                <button key={b.id} type="button" onClick={() => open(i)} className={chipIdle}>
                  <ChipText batch={b} short={sameMonth} />
                </button>
              ))}
            </div>
            {departsSummary.map((line) => (
              <p key={line} className="mt-1.5 mb-0 text-[14px] text-ink-soft lg:text-[15px]">
                {line}
              </p>
            ))}
          </>
        )}
      </div>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => open()}
        className="mt-5 flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-[3px] border border-forest-800 bg-forest-800 px-5 py-[13px] text-center text-[15px] font-semibold tracking-[.01em] text-cream transition-[background-color,box-shadow,transform] hover:bg-forest-950 lg:mt-3 lg:inline-flex lg:w-auto lg:px-[30px] lg:py-[15px] lg:text-[17px] lg:shadow-[0_6px_18px_rgba(12,42,23,.24)] lg:hover:-translate-y-px lg:hover:shadow-[0_10px_24px_rgba(12,42,23,.3)] lg:active:translate-y-0"
      >
        {t('open')}
        <span aria-hidden className="text-[18px] leading-none lg:text-[19px]">
          →
        </span>
      </button>

      <dialog
        ref={ref}
        aria-labelledby={headingId}
        onClose={() => setIsOpen(false)}
        onClick={(e) => {
          if (e.target === ref.current) close()
        }}
        className="m-auto max-h-[calc(100dvh-24px)] w-[calc(100vw-24px)] max-w-[720px] rounded-[6px] bg-cream p-0 text-left text-ink shadow-[0_24px_80px_rgba(12,42,23,.35)] backdrop:bg-forest-950/70 open:flex open:flex-col"
      >
        <div className="max-h-[calc(100dvh-24px)] overflow-y-auto overscroll-contain px-5 pt-6 pb-8 lg:px-10 lg:pt-8 lg:pb-10">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="text-[12px] font-bold tracking-[.14em] text-ember-600 uppercase lg:text-[13px] lg:tracking-[.16em]">
                {t('eyebrow')}
              </div>
              <h2
                id={headingId}
                className="m-0 mt-2 font-serif text-[26px] leading-[1.15] font-normal text-forest-950 lg:text-[34px]"
              >
                {timeline.heading}
              </h2>
            </div>
            <button
              type="button"
              onClick={close}
              aria-label={t('close')}
              className="-mt-1 -mr-2 flex size-10 flex-none cursor-pointer items-center justify-center rounded-full border-0 bg-transparent text-[26px] leading-none text-moss-600 hover:bg-cream-hover hover:text-forest-950"
            >
              ×
            </button>
          </div>

          {/* Batch — picker when there are several, the dates when there is one */}
          <div className="mt-6 border-t border-line pt-5">
            <div className="text-[12px] tracking-[.14em] text-moss-500 uppercase">
              {single ? label : t('chooseBatch')}
              {monthTag}
            </div>
            {single ? (
              <p className="mt-1.5 mb-0 font-serif text-[22px] leading-[1.15] text-forest-950 lg:text-[24px]">
                {dates(batch)} {addDays(batch.day1, 0).getUTCFullYear()}
              </p>
            ) : (
              <div role="group" aria-label={t('chooseBatch')} className="mt-2.5 flex gap-2 overflow-x-auto lg:flex-wrap">
                {timeline.batches.map((b, i) => (
                  <button
                    key={b.id}
                    type="button"
                    aria-pressed={i === batchIndex}
                    onClick={() => setBatchIndex(i)}
                    className={i === batchIndex ? chipOn : chipIdle}
                  >
                    <ChipText batch={b} short={sameMonth} />
                  </button>
                ))}
              </div>
            )}
            <p className={`${single ? 'mt-1' : 'mt-3'} mb-0 text-[14px] text-ink-soft lg:text-[15px]`}>
              {departsLine(batch)}
            </p>
            {batch.seats && <p className={`mt-1 mb-0 ${seatsLine} lg:text-[15px]`}>{seatsText(batch.seats)}</p>}
          </div>

          <ol className="mt-6 flex flex-col gap-7 lg:mt-7 lg:gap-8">
            {timeline.blocks.map((block) => (
              <li key={`${block.day}-${block.title}`} className="border-t border-line pt-5">
                <div className="text-[12px] tracking-[.14em] text-moss-500 uppercase">
                  {t('day', { n: block.day })} · {formatDay(addDays(batch.day1, block.day - 1))}
                  {block.label ? ` · ${block.label}` : ''}
                </div>
                <h3 className="m-0 mt-1 font-serif text-[22px] leading-[1.2] font-normal text-forest-950 lg:text-[24px]">
                  {block.title}
                </h3>
                <ul className="mt-3 flex flex-col gap-2">
                  {block.items.map((item) => (
                    <li
                      key={item.time + item.what}
                      className="grid grid-cols-[88px_1fr] gap-x-3 text-[15px] leading-[1.5] lg:grid-cols-[96px_1fr] lg:text-[16px]"
                    >
                      <span className="font-semibold whitespace-nowrap text-ember-800">{item.time}</span>
                      <span className="text-ink">{item.what}</span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>

          <div className="mt-7 border-t border-line pt-5 lg:mt-8">
            <div className="text-[12px] tracking-[.14em] text-moss-500 uppercase">{t('included')}</div>
            <ul className="mt-2.5 flex flex-wrap gap-2">
              {p.included.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-moss-150 px-3 py-1 text-[14px] font-semibold text-forest-800"
                >
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-3 mb-0 text-[14px] leading-[1.5] text-ink-soft">
              <span className="font-semibold text-ink">{t('notIncluded')}:</span> {p.notIncluded.join(' · ')}
            </p>
            <p className="mt-2 mb-0 text-[14px] leading-[1.5] text-ink-soft">{p.mealsNote}</p>
            <p className="mt-2 mb-0 text-[14px] leading-[1.5] text-ink-soft">{t('note')}</p>
          </div>

          <div className="mt-7 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <span className="block">
              <span className="block text-[24px] leading-none font-bold text-forest-950">
                {p.price} <span className="text-[14px] font-normal text-ink-soft">{p.priceNote}</span>
              </span>
              <span className="mt-1 block text-[14px] text-ember-800">{p.advance}</span>
            </span>
            <a
              href={whatsAppLink(weekendBookingMessage(p, batch))}
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-[3px] bg-ember-600 px-5 py-[13px] text-center text-[16px] font-semibold whitespace-nowrap hover:bg-ember-800 lg:inline-block lg:px-[30px] lg:py-[14px] lg:text-[17px]"
            >
              {/* Colour on the span: the global `a { color }` rule outranks utilities on the anchor. */}
              <span className="text-cream">{t('whatsAppCta', { keyword: p.whatsAppKeyword })}</span>
            </a>
          </div>
        </div>
      </dialog>
    </div>
  )
}
