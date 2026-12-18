import { useTranslations } from 'next-intl'
import type { FaqItem } from '@/lib/treks'

/** The questions that arrive on WhatsApp, answered on the page — the same on
 *  every trek. Native <details>, so it works without JavaScript. */
export default function TrekFaq({ items }: { items: FaqItem[] }) {
  const t = useTranslations('treksPage.faq')

  return (
    <section id="faq" className="scroll-mt-4 border-b border-line bg-cream">
      <div className="mx-auto max-w-[1440px] px-5 pt-9 pb-12 lg:grid lg:grid-cols-[1fr_minmax(0,760px)] lg:gap-14 lg:px-14 lg:pt-[72px] lg:pb-20">
        <h2 className="m-0 font-serif text-[26px] leading-[1.1] font-normal text-forest-950 lg:text-[36px]">
          {t('heading')}
        </h2>
        <div className="mt-4 border-t border-line lg:mt-0">
          {items.map((item) => (
            <details key={item.q} className="group border-b border-line">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-[18px] [&::-webkit-details-marker]:hidden">
                <span className="font-serif text-[19px] leading-[1.25] text-forest-950 lg:text-[22px]">{item.q}</span>
                <span
                  aria-hidden
                  className="text-[24px] leading-none font-light text-moss-500 transition-transform duration-200 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-0 mb-0 pb-5 text-[15px] leading-[1.55] text-ink lg:text-[17px]">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
