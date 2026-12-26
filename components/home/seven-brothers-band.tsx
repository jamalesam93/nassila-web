'use client'

import Image from 'next/image'
import { motion, useReducedMotion } from 'motion/react'
import { useLocale, useTranslations } from 'next-intl'
import { useState } from 'react'
import { Link } from '@/i18n/navigation'

const FRIEZE_BROTHERS = [
  { key: 'maktab', en: 'Maktab', ar: 'مكتب' },
  { key: 'masdar', en: 'Masdar', ar: 'مصدر' },
  { key: 'raqim', en: 'Raqim', ar: 'رقيم' },
  { key: 'tasnif', en: 'Tasnif', ar: 'تصنيف' },
  { key: 'shahid', en: 'Shahid', ar: 'شاهد' },
  { key: 'sanad', en: 'Sanad', ar: 'سند' },
  { key: 'sharh', en: 'Sharh', ar: 'شرح' },
] as const

export function SevenBrothersBand() {
  const t = useTranslations('brothers')
  const locale = useLocale()
  const isAr = locale === 'ar'
  const reduceMotion = useReducedMotion()
  const [hovered, setHovered] = useState<number | null>(5) // Gently highlight Sanad by default

  return (
    <section className="bg-[#0f1217] py-20 text-[#F3EFE6]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-citation text-3xl font-semibold tracking-tight sm:text-4xl">
            {t('friezeTitle')}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#A7A196] sm:text-base">
            {t('friezeSubtitle')}
          </p>
        </div>

        {/* Scroll-revealed bespoke 21:9 Obsidian Frieze with warm spotlight on hover */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto mt-10 aspect-[21/9] w-full overflow-hidden rounded-xl"
        >
          <Image
            src="/media/art/seven-brothers-frieze.jpg"
            alt={t('friezeTitle')}
            fill
            sizes="(max-width: 1200px) 100vw, 1152px"
            className="select-none object-cover object-center"
          />

          {/* Subtle warm radial spotlight over the hovered brother's motif */}
          {hovered !== null ? (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 transition-opacity duration-300"
              style={{
                background: `radial-gradient(circle 140px at ${((hovered + 0.5) / 7) * 100}% 50%, rgba(232, 131, 78, 0.22), transparent 72%)`,
              }}
            />
          ) : null}

          {/* Interactive transparent hover columns over the 7 engraved motifs */}
          <div className="absolute inset-0 grid grid-cols-7" dir="ltr">
            {FRIEZE_BROTHERS.map((b, idx) => (
              <button
                key={b.key}
                type="button"
                aria-label={`${b.en} (${b.ar})`}
                onMouseEnter={() => setHovered(idx)}
                onFocus={() => setHovered(idx)}
                className="h-full w-full cursor-pointer bg-transparent focus-visible:outline-none"
              />
            ))}
          </div>
        </motion.div>

        {/* Aligned Bilingual Labels Under the 7 Engraved Motifs */}
        <div
          className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7"
          dir="ltr"
        >
          {FRIEZE_BROTHERS.map((b, idx) => {
            const isAct = hovered === idx
            return (
              <button
                key={b.key}
                type="button"
                onMouseEnter={() => setHovered(idx)}
                onClick={() => setHovered(idx)}
                className={`rounded-lg border px-2.5 py-2.5 text-center transition-colors ${
                  isAct
                    ? 'border-[#E8834E]/60 bg-[#1A1D24] text-[#F3EFE6]'
                    : 'border-[#252932] bg-transparent text-[#A7A196] hover:border-[#3A404D] hover:text-[#F3EFE6]'
                }`}
              >
                <div className={`font-citation text-base font-semibold ${isAr ? 'font-arabic-display font-bold' : ''}`}>
                  {isAr ? b.ar : b.en}
                </div>
                <div className={`mt-0.5 text-xs opacity-75 ${isAr ? '' : 'font-arabic-display'}`}>
                  {isAr ? b.en : b.ar}
                </div>
              </button>
            )
          })}
        </div>

        {hovered !== null ? (
          <p className="mx-auto mt-6 max-w-2xl text-center text-sm leading-relaxed text-[#CFC9BE]">
            <span className="font-semibold text-[#E8834E]">
              {isAr ? FRIEZE_BROTHERS[hovered].ar : FRIEZE_BROTHERS[hovered].en}
            </span>
            {' — '}
            {t(`${FRIEZE_BROTHERS[hovered].key}.desc`)}
          </p>
        ) : null}

        <div className="mt-7 text-center">
          <Link
            href="/docs/workers"
            className="inline-flex items-center rounded-md border border-[#2F3440] px-4 py-2 text-xs font-medium text-[#F3EFE6] transition-colors hover:border-[#E8834E]/70 hover:text-[#E8834E]"
          >
            {t('readGlossary')}
          </Link>
        </div>
      </div>
    </section>
  )
}
