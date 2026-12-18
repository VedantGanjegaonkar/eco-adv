import { getTranslations, setRequestLocale } from 'next-intl/server'
import type { Metadata } from 'next'
import Header from '@/components/Common/Header'
import Footer from '@/components/Common/Footer'
import TrekCard from '@/components/Trek/TrekCard'
import { trekPages } from '@/lib/treks'

export async function treksIndexMetadata(locale: string): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'treksPage.meta' })
  return { title: t('title'), description: t('description') }
}

/** Every trek running now, as cards. Served at /treks and at /treks/sahyadri —
 *  the address the Meta ads send people to. */
export default async function TreksIndex({ locale }: { locale: string }) {
  setRequestLocale(locale)
  const t = await getTranslations('treksPage')

  return (
    <>
      <Header />
      <main>
        {/* Compact on purpose: the cards should start high on a phone. The
            page name is a small label; the line about the Sahyadri is the
            headline; the travel facts sit to the side (below, on phones). */}
        <section className="border-b border-line bg-cream">
          <div className="mx-auto max-w-[1440px] px-5 pt-4 pb-5 lg:grid lg:grid-cols-[1fr_auto] lg:items-end lg:gap-14 lg:px-14 lg:pt-7 lg:pb-8">
            <div>
              <h1 className="m-0 text-[12px] font-semibold tracking-[0.14em] text-forest-700 uppercase lg:text-[13px]">
                {t('heading')}
              </h1>
              <p className="mt-1.5 mb-0 max-w-[900px] font-serif text-[22px] leading-[1.2] text-balance text-forest-950 lg:mt-2 lg:text-[32px]">
                {t('lead')}
              </p>
              <p className="mt-1.5 mb-0 text-[14px] leading-[1.5] text-ink-soft lg:mt-2 lg:text-[16px]">
                {t('leadSub')}
              </p>
            </div>
            <ul className="m-0 mt-3 list-none p-0 text-[13px] leading-[1.55] text-ink-soft lg:mt-0 lg:border-l lg:border-line lg:pl-6 lg:text-[14px] lg:leading-[1.7]">
              {(t.raw('facts') as string[]).map((f, i, all) => (
                <li key={f} className="inline lg:block">
                  {f}
                  {i < all.length - 1 && (
                    <span aria-hidden className="lg:hidden">
                      {'\u00a0· '}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mx-auto max-w-[1440px] px-5 py-5 lg:px-14 lg:pt-8 lg:pb-24">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {trekPages.map((trek) => (
              <TrekCard key={trek.slug} trek={trek} />
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
