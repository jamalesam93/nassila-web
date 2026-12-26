import { setRequestLocale } from 'next-intl/server'
import { FeatureStrip } from '@/components/home/feature-strip'
import { HeroSplash } from '@/components/home/hero-splash'
import { OuroborosScroll } from '@/components/home/ouroboros-scroll'
import { SevenBrothersBand } from '@/components/home/seven-brothers-band'
import { TryCitationDemo } from '@/components/home/try-citation-demo'
import type { Locale } from '@/i18n/routing'

type Props = { params: Promise<{ locale: Locale }> }

export default async function HomePage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)

  return (
    <>
      <HeroSplash />
      <OuroborosScroll />
      <SevenBrothersBand />
      <TryCitationDemo />
      <FeatureStrip />
    </>
  )
}
