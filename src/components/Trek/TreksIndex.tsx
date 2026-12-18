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
        <section className="border-b border-line bg-cream">
          <div className="mx-auto max-w-[1440px] px-5 pt-5 pb-6 lg:px-14 lg:pt-7 lg:pb-9">
            <div className="lg:flex lg:items-baseline lg:justify-between lg:gap-10">
              <h1 className="m-0 font-serif text-[28px] leading-[1.1] font-normal text-forest-950 lg:text-[36px]">
                {t('heading')}
              </h1>
              <p className="mt-1 mb-0 max-w-[560px] text-[15px] leading-[1.45] text-ink-soft lg:mt-0 lg:text-right lg:text-[16px]">
                {t('sub')}
              </p>
            </div>
            {/* What the treks are about, beyond the logistics above. */}
            <p className="mt-5 mb-0 max-w-[1040px] font-serif text-[22px] leading-[1.25] text-balance text-forest-800 lg:mt-7 lg:text-[30px]">
              {t('lead')}
            </p>
            <p className="mt-2 mb-0 max-w-[640px] text-[15px] leading-[1.55] text-ink-soft lg:mt-3 lg:text-[17px]">
              {t('leadSub')}
            </p>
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
