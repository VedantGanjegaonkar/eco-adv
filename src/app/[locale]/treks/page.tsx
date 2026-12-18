import type { Metadata } from 'next'
import TreksIndex, { treksIndexMetadata } from '@/components/Trek/TreksIndex'

type Props = {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  return treksIndexMetadata(locale)
}

export default async function TreksPage({ params }: Props) {
  const { locale } = await params
  return <TreksIndex locale={locale} />
}
