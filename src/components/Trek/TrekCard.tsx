import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import { addDays, formatRange, monthShort } from '@/lib/dates'
import type { TrekPage } from '@/lib/treks'

const coverSizes = '(min-width:1440px) 427px, (min-width:1024px) 30vw, (min-width:768px) 48vw, 100vw'

/** One trek on the index — a compact card that sits three-up on desktop. A
 *  trek with no photo yet gets a dark panel with its name in place of the cover. */
export default function TrekCard({ trek }: { trek: TrekPage }) {
  const t = useTranslations('treksPage')
  const p = trek.weekend
  const photo =
    trek.card ??
    (trek.cover ? { src: trek.cover, alt: trek.coverAlt ?? '', position: trek.coverPosition } : undefined)
  const batches = p.timeline.batches
  // “2–3, 9–10, 16–17 Jan” when every batch sits in one month, else each range in full.
  const month = monthShort(addDays(batches[0].day1, 0))
  const oneMonth = batches.every(
    (b) => monthShort(addDays(b.day1, 0)) === month && monthShort(addDays(b.day1, 1)) === month,
  )
  const dates = oneMonth
    ? `${batches.map((b) => `${addDays(b.day1, 0).getUTCDate()}–${addDays(b.day1, 1).getUTCDate()}`).join(', ')} ${month}`
    : batches.map((b) => formatRange(addDays(b.day1, 0), addDays(b.day1, 1))).join(' · ')

  return (
    <Link
      href={`/treks/${trek.slug}`}
      className="group flex flex-col overflow-hidden rounded-[4px] border border-line bg-cream transition-shadow hover:shadow-[0_8px_30px_rgba(12,42,23,.10)]"
    >
      <span className="relative block aspect-[4/3] w-full overflow-hidden bg-forest-950">
        {photo ? (
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            placeholder="blur"
            sizes={coverSizes}
            className={`object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] ${photo.position ?? ''}`}
          />
        ) : (
          <span className="absolute inset-0 flex items-end p-5">
            <span className="block font-serif text-[40px] leading-[1.05] text-cream">{trek.title}</span>
          </span>
        )}
      </span>

      {/* Colours sit on spans: the global `a { color }` rule outranks utilities on the anchor. */}
      <span className="flex flex-1 flex-col p-4 lg:p-5">
        <span className="block text-[11px] tracking-[.14em] text-moss-500 uppercase">{trek.region}</span>
        <span className="mt-1 block font-serif text-[26px] leading-[1.15] text-forest-950 lg:text-[28px]">
          {p.title}
        </span>
        <span className="mt-1.5 block text-[15px] leading-[1.5] text-ink-soft">{trek.summary}</span>

        <span className="mt-3 mb-3 flex flex-col gap-y-1 text-[14px] text-ink lg:mb-4">
          <span className="block">
            {p.dur} · <span className="font-semibold">{p.price}</span>
          </span>
          <span className="block">{t('batchesFact', { count: batches.length, dates })}</span>
        </span>

        <span className="mt-auto block border-t border-line pt-3 text-[15px] font-semibold text-ember-600 group-hover:text-ember-800 lg:pt-4">
          {t('learnMore')}
        </span>
      </span>
    </Link>
  )
}
