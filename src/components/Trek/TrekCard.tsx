import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import { addDays, formatRange, monthShort } from '@/lib/dates'
import type { TrekPage } from '@/lib/treks'

const coverSizes = '(min-width:1440px) 427px, (min-width:1024px) 30vw, (min-width:768px) 48vw, 86vw'

/** One trek on the index. From tablet up, a compact card that sits in a grid
 *  (photo above, text below). On phones, a full-height slide of the carousel:
 *  the photo fills the card and the text sits over its bottom, on a shade.
 *  A trek with no photo yet gets a dark panel with its name in place of the cover. */
export default function TrekCard({ trek, eager = false }: { trek: TrekPage; eager?: boolean }) {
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
      className="group relative flex h-full flex-col overflow-hidden rounded-[14px] bg-forest-950 shadow-[0_10px_30px_rgba(12,42,23,.18)] md:rounded-[4px] md:border md:border-line md:bg-cream md:shadow-none md:transition-shadow md:hover:shadow-[0_8px_30px_rgba(12,42,23,.10)]"
    >
      <span className="absolute inset-0 block overflow-hidden bg-forest-950 md:relative md:inset-auto md:aspect-[4/3] md:w-full">
        {photo ? (
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            placeholder="blur"
            sizes={coverSizes}
            preload={eager}
            className={`object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] ${photo.position ?? ''}`}
          />
        ) : (
          <span className="absolute inset-0 hidden items-end p-5 md:flex">
            <span className="block font-serif text-[40px] leading-[1.05] text-cream">{trek.title}</span>
          </span>
        )}
      </span>

      {/* Phones: a shade under the text, so it reads on any photo. */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 block h-[68%] bg-linear-to-t from-forest-950 from-25% via-forest-950/70 to-transparent md:hidden"
      />

      {/* Colours sit on spans: the global `a { color }` rule outranks utilities on the anchor. */}
      <span className="relative mt-auto flex flex-col p-5 pb-5 md:mt-0 md:flex-1 md:p-4 lg:p-5">
        <span className="block text-[11px] font-medium tracking-[.14em] text-cream/80 uppercase md:font-normal md:text-moss-500">
          {trek.region}
        </span>
        <span className="mt-1 block font-serif text-[28px] leading-[1.1] text-cream md:text-[26px] md:leading-[1.15] md:text-forest-950 lg:text-[28px]">
          {p.title}
        </span>
        <span className="mt-1.5 line-clamp-2 text-[14px] leading-[1.45] text-moss-200 md:line-clamp-none md:text-[15px] md:leading-[1.5] md:text-ink-soft">
          {trek.summary}
        </span>

        <span className="mt-3 flex flex-col gap-y-0.5 text-[14px] text-cream md:mb-3 md:gap-y-1 md:text-ink lg:mb-4">
          <span className="block">
            {p.dur} · <span className="font-semibold">{p.price}</span>
          </span>
          <span className="block text-moss-200 md:text-ink">{t('batchesFact', { count: batches.length, dates })}</span>
        </span>

        <span className="mt-4 block self-start rounded-full bg-ember-600 px-5 py-2.5 text-[15px] font-semibold text-cream md:mt-auto md:self-stretch md:rounded-none md:border-t md:border-line md:bg-transparent md:px-0 md:pt-3 md:pb-0 md:text-ember-600 md:group-hover:text-ember-800 lg:pt-4">
          {t('learnMore')}
        </span>
      </span>
    </Link>
  )
}
