'use client'

import Image from 'next/image'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useLocale, useTranslations } from 'next-intl'
import { useCallback, useEffect, useState } from 'react'

/**
 * The Seven Brothers forming Nassila's Ouroboros, positioned clockwise around
 * the 7 engraved medallions of `ouroboros-ring-{light,dark}.jpg` (12 o'clock is
 * the golden calligraphy-nib clasp where Sharh closes back into Maktab).
 */
const BROTHERS = [
  { key: 'maktab', angleDeg: 45, ar: 'مكتب', en: 'Maktab', num: '01' },
  { key: 'masdar', angleDeg: 90, ar: 'مصدر', en: 'Masdar', num: '02' },
  { key: 'raqim', angleDeg: 135, ar: 'رقيم', en: 'Raqim', num: '03' },
  { key: 'tasnif', angleDeg: 180, ar: 'تصنيف', en: 'Tasnif', num: '04' },
  { key: 'shahid', angleDeg: 225, ar: 'شاهد', en: 'Shahid', num: '05' },
  { key: 'sanad', angleDeg: 270, ar: 'سند', en: 'Sanad', num: '06' },
  { key: 'sharh', angleDeg: 315, ar: 'شرح', en: 'Sharh', num: '07' },
] as const

const CX = 500
const CY = 501
const R = 311

function medallionCoords(angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180
  return {
    x: CX + R * Math.cos(rad),
    y: CY + R * Math.sin(rad),
  }
}

export function OuroborosScroll() {
  const home = useTranslations('home')
  const brothers = useTranslations('brothers')
  const locale = useLocale()
  const isAr = locale === 'ar'
  const reduceMotion = useReducedMotion()

  const [active, setActive] = useState(5) // Default to Sanad (سند) — the heart of the chain
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (reduceMotion || paused) return
    const id = window.setInterval(() => {
      setActive((prev) => (prev + 1) % BROTHERS.length)
    }, 4500)
    return () => window.clearInterval(id)
  }, [reduceMotion, paused])

  const selectBrother = useCallback((idx: number) => {
    setActive(idx)
    setPaused(true)
  }, [])

  const current = BROTHERS[active]
  const arcOffset = ((current.angleDeg) / 360) * (2 * Math.PI * R)

  return (
    <section className="py-20 sm:py-24" id="how-it-works">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-citation text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {home('loopTitle')}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            {home('loopSubtitle')}
          </p>
        </div>

        {/* Interactive Engraved Calligraphy-Nib Ouroboros */}
        <div
          className="relative mx-auto mt-10 aspect-square w-full max-w-[540px]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Pixel-matched Light & Dark bespoke ring illustrations with seamless feathered perimeter */}
          <div
            className="absolute inset-0"
            style={{
              WebkitMaskImage: 'radial-gradient(circle at center, black 74%, transparent 96%)',
              maskImage: 'radial-gradient(circle at center, black 74%, transparent 96%)',
            }}
          >
            <Image
              src="/media/art/ouroboros-ring-light.jpg"
              alt={home('loopTitle')}
              fill
              sizes="(max-width: 640px) 100vw, 540px"
              className="art-light-only select-none object-contain transition-opacity duration-500"
            />
            <Image
              src="/media/art/ouroboros-ring-dark.jpg"
              alt={home('loopTitle')}
              fill
              sizes="(max-width: 640px) 100vw, 540px"
              className="art-dark-only select-none object-contain transition-opacity duration-500"
            />
          </div>

          {/* Precision SVG Halo & Traveling Light Arc Overlay */}
          <svg
            viewBox="0 0 1000 1000"
            className="absolute inset-0 h-full w-full"
            role="group"
            aria-label={home('loopTitle')}
          >
            {/* Subtle luminous arc gliding along the braided band */}
            {!reduceMotion ? (
              <motion.circle
                cx={CX}
                cy={CY}
                r={R}
                fill="none"
                stroke="hsl(var(--primary))"
                strokeWidth="5"
                strokeLinecap="round"
                strokeDasharray={`180 ${Math.round(2 * Math.PI * R)}`}
                transform={`rotate(-90 ${CX} ${CY})`}
                animate={{ strokeDashoffset: -arcOffset + 90 }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                opacity={0.45}
              />
            ) : null}

            {/* 7 Interactive Medallion Hotspots */}
            {BROTHERS.map((b, i) => {
              const { x, y } = medallionCoords(b.angleDeg)
              const isAct = i === active
              return (
                <g
                  key={b.key}
                  role="button"
                  tabIndex={0}
                  aria-label={`${b.en} (${b.ar})`}
                  aria-pressed={isAct}
                  onClick={() => selectBrother(i)}
                  onMouseEnter={() => selectBrother(i)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      selectBrother(i)
                    }
                  }}
                  className="cursor-pointer outline-none"
                >
                  {/* Generous accessible hit target */}
                  <circle cx={x} cy={y} r="64" fill="transparent" />

                  {/* Breathing outer halo on active medallion */}
                  {isAct && !reduceMotion ? (
                    <circle
                      cx={x}
                      cy={y}
                      r="58"
                      fill="none"
                      stroke="hsl(var(--primary))"
                      strokeWidth="3.5"
                      className="medallion-pulse"
                    />
                  ) : null}

                  {/* Crisp ring highlight */}
                  <motion.circle
                    cx={x}
                    cy={y}
                    r="50"
                    fill={isAct ? 'hsl(var(--primary) / 0.14)' : 'transparent'}
                    stroke={isAct ? 'hsl(var(--primary))' : 'transparent'}
                    strokeWidth="4"
                    initial={false}
                    animate={{
                      scale: isAct ? 1 : 0.92,
                      opacity: isAct ? 1 : 0,
                    }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    style={{ transformOrigin: `${x}px ${y}px` }}
                  />
                </g>
              )
            })}
          </svg>

          {/* Serene Breathing Center Sanctuary */}
          <div className="pointer-events-none absolute inset-[24%] flex flex-col items-center justify-center rounded-full px-4 text-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${current.key}-${locale}`}
                initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-2"
              >
                <p className="font-mono text-xs text-primary">
                  {current.num} · {brothers(`${current.key}.stage`)}
                </p>
                <h3 className="font-citation text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                  {isAr ? (
                    <span className="font-arabic-display font-bold">{current.ar}</span>
                  ) : (
                    <span>{current.en}</span>
                  )}
                  <span className={`ms-2.5 text-xl font-normal text-muted-foreground ${isAr ? '' : 'font-arabic-display'}`}>
                    {isAr ? current.en : current.ar}
                  </span>
                </h3>
                <p className="mx-auto max-w-[26ch] text-xs leading-relaxed text-muted-foreground sm:text-sm">
                  {brothers(`${current.key}.desc`)}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Clean Horizontal Brother Selector Strip (accessible & mobile-first) */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          {BROTHERS.map((b, i) => {
            const isAct = i === active
            return (
              <button
                key={b.key}
                type="button"
                onClick={() => selectBrother(i)}
                className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs transition-colors ${
                  isAct
                    ? 'border-primary bg-primary text-primary-foreground font-medium'
                    : 'border-border bg-card text-muted-foreground hover:bg-accent hover:text-foreground'
                }`}
              >
                <span className="font-mono text-[11px] opacity-75">{b.num}</span>
                <span>{isAr ? b.ar : b.en}</span>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
