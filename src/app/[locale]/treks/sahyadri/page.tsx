// /treks/sahyadri is where the Meta ads land: it shows every trek, the same
// list as /treks. Takes precedence over treks/[slug], and no trek uses the slug.
import type { Metadata } from 'next'
import TreksIndex, { treksIndexMetadata } from '@/components/Trek/TreksIndex'

type Props = {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  return treksIndexMetadata(locale)
}

export default async function SahyadriTreksPage({ params }: Props) {
  const { locale } = await params
  return <TreksIndex locale={locale} />
}
