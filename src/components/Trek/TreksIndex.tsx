import { getTranslations, setRequestLocale } from 'next-intl/server'
import type { Metadata } from 'next'
import Header from '@/components/Common/Header'
import Footer from '@/components/Common/Footer'
import TrekCard from '@/components/Trek/TrekCard'
import TrekCarousel from '@/components/Trek/TrekCarousel'
import { trekPages } from '@/lib/treks'
import { siteUrl } from '@/lib/siteUrl'
import shareCard from '@/assets/og/treks.jpg'

/** The link preview for /treks and /treks/sahyadri — what WhatsApp, Instagram
 *  and Facebook show when the link is shared: a 1200×630 card of the three
 *  January treks (src/assets/og/treks.jpg, 71 KB; WhatsApp skips big images). */
export async function treksIndexMetadata(locale: string): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'treksPage.meta' })
  const title = t('shareTitle')
  const description = t('shareDescription')
  return {
    metadataBase: siteUrl(),
    title: t('title'),
    description: t('description'),
    openGraph: {
      title,
      description,
      type: 'website',
      siteName: 'Eco Adventure & Sports Society',
      images: [{ url: shareCard.src, width: 1200, height: 630, alt: t('shareAlt') }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [shareCard.src] },
  }
}

/** The trek that opens the carousel on phones. */
const PHONE_FIRST = 'sandhan-ratangad'
/** Grid order from tablet up: the order of `trekPages`. Literal, for Tailwind. */
const GRID_ORDER = ['md:order-1', 'md:order-2', 'md:order-3', 'md:order-4', 'md:order-5', 'md:order-6']

/** Every trek running now, as cards. Served at /treks and at /treks/sahyadri —
 *  the address the Meta ads send people to, so mostly opened in Instagram's
 *  browser on a phone. There the cards come first, as a carousel that fills
 *  the screen, and the words about the Sahyadri close the page. */
export default async function TreksIndex({ locale }: { locale: string }) {
  setRequestLocale(locale)
  const t = await getTranslations('treksPage')
  const slides = trekPages
    .map((trek, i) => ({ trek, order: GRID_ORDER[i] }))
    .sort((a, b) => Number(b.trek.slug === PHONE_FIRST) - Number(a.trek.slug === PHONE_FIRST))

  return (
    <>
      <Header />
      <main className="flex flex-col">
        {/* Desktop: the intro on top. Phones: after the cards (order-last), as
            the close of the page. The page name is a small label; the line about
            the Sahyadri is the headline; the travel facts sit to the side. */}
        <section className="order-last border-t border-line bg-cream md:order-first md:border-t-0 md:border-b">
          <div className="mx-auto max-w-[1440px] px-5 pt-6 pb-8 md:pt-4 md:pb-5 lg:grid lg:grid-cols-[1fr_auto] lg:items-end lg:gap-14 lg:px-14 lg:pt-7 lg:pb-8">
            <div>
              <h1 className="sr-only m-0 text-[12px] font-semibold tracking-[0.14em] text-forest-700 uppercase md:not-sr-only lg:text-[13px]">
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

        <section className="mx-auto w-full max-w-[1440px] pb-5 md:px-5 md:pt-5 lg:px-14 lg:pt-8 lg:pb-24">
          <TrekCarousel
            count={slides.length}
            kicker={t('mobileKicker')}
            label={t('carouselLabel')}
            goToLabel={t.raw('showTrek') as string}
          >
            {slides.map(({ trek, order }, i) => (
              <div
                key={trek.slug}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} / ${slides.length}`}
                className={`h-[clamp(420px,calc(100svh-150px),600px)] w-[86vw] max-w-[420px] shrink-0 snap-start md:h-auto md:w-auto md:max-w-none ${order}`}
              >
                <TrekCard trek={trek} eager={i === 0} />
              </div>
            ))}
          </TrekCarousel>
        </section>
      </main>
      <Footer />
    </>
  )
}
