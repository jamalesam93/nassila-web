'use client'

import Image from 'next/image'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useLocale, useTranslations } from 'next-intl'
import { useRef } from 'react'
import { Link } from '@/i18n/navigation'
import { CURRENT_RELEASE } from '@/lib/release-train'

export function HeroSplash() {
  const t = useTranslations('home')
  const locale = useLocale()
  const isAr = locale === 'ar'
  const reduceMotion = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const artY = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [0, 22])

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden border-b border-border/70 bg-background"
    >
      {/* Full-bleed Editorial Artwork Layer (seamlessly matched to #FAF7F0 light / #101216 dark) */}
      <motion.div
        style={{ y: artY }}
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 hidden lg:block ${isAr ? '-scale-x-100' : ''}`}
      >
        <div className="relative mx-auto h-full max-w-[1440px]">
          <Image
            src="/media/art/hero-splash-light.jpg"
            alt=""
            fill
            priority
            sizes="1440px"
            className="art-light-only object-cover object-right transition-opacity duration-500"
          />
          <Image
            src="/media/art/hero-splash-dark.jpg"
            alt=""
            fill
            priority
            sizes="1440px"
            className="art-dark-only object-cover object-right transition-opacity duration-500"
          />
          {/* Subtle animated ink droplet traveling along the engraved terracotta thread */}
          {!reduceMotion ? (
            <svg
              viewBox="0 0 1600 900"
              preserveAspectRatio="xMaxYMid slice"
              className="absolute inset-0 h-full w-full"
            >
              <path
                d="M 818 468 C 930 398, 1085 458, 1188 456 C 1272 454, 1326 402, 1384 398"
                fill="none"
                stroke="hsl(var(--primary))"
                strokeWidth="3.5"
                strokeLinecap="round"
                className="hero-ink-pulse"
              />
            </svg>
          ) : null}
          {/* Soft paper veil on the copy side so typography always stays razor-legible */}
          <div className="absolute inset-y-0 left-0 w-[56%] bg-gradient-to-r from-background via-background/92 to-transparent" />
        </div>
      </motion.div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-28">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-xl"
        >
          <p className="inline-flex items-center gap-2 rounded-md border border-border bg-card/85 px-2.5 py-1 font-mono text-xs text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-[hsl(var(--verdict-pass))]" />
            <span className="ltr-isolate">v{CURRENT_RELEASE.version}</span>
            <span>·</span>
            <span>{t('heroBadge')}</span>
          </p>

          <h1 className="font-citation mt-5 text-4xl font-semibold leading-[1.12] tracking-tight text-foreground sm:text-5xl">
            {t('heroTagline')}
          </h1>

          <p className="mt-4 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
            {t('heroSubtitle')}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/download"
              className="inline-flex items-center rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              {t('downloadCta')}
            </Link>
            <a
              href="#how-it-works"
              className="inline-flex items-center rounded-md border border-border bg-card/80 px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-accent"
            >
              {t('seeHow')}
            </a>
          </div>

          <p className="mt-5 font-mono text-xs text-muted-foreground">{t('heroFootnote')}</p>
        </motion.div>

        {/* Mobile / tablet clean framed splash below copy */}
        <div className="mt-10 overflow-hidden rounded-xl border border-border bg-background lg:hidden">
          <div className={`relative aspect-[16/9] w-full ${isAr ? '-scale-x-100' : ''}`}>
            <Image
              src="/media/art/hero-splash-light.jpg"
              alt={t('heroTitle')}
              fill
              priority
              sizes="100vw"
              className="art-light-only object-cover object-center transition-opacity duration-500"
            />
            <Image
              src="/media/art/hero-splash-dark.jpg"
              alt={t('heroTitle')}
              fill
              priority
              sizes="100vw"
              className="art-dark-only object-cover object-center transition-opacity duration-500"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
