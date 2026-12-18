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
        {/* Kept short so the cards start high: the line about the Sahyadri is
            the page heading (the nav already says Treks), and the travel facts
            share a row with the line under it. */}
        <section className="border-b border-line bg-cream">
          <div className="mx-auto max-w-[1440px] px-5 pt-4 pb-4 lg:px-14 lg:pt-6 lg:pb-5">
            <h1 className="m-0 font-serif text-[21px] leading-[1.2] font-normal text-balance text-forest-950 lg:text-[28px]">
              {t('lead')}
            </h1>
            <div className="mt-1 lg:mt-1.5 lg:flex lg:flex-wrap lg:items-baseline lg:justify-between lg:gap-x-10 lg:gap-y-1">
              <p className="m-0 text-[14px] leading-[1.45] text-ink-soft lg:text-[15px]">
                {t('leadSub')}
              </p>
              <p className="mt-1.5 mb-0 text-[13px] leading-[1.45] font-medium text-forest-700 lg:mt-0 lg:text-[14px]">
                {t('facts')}
              </p>
            </div>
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
