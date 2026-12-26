'use client'

import { motion, useReducedMotion } from 'motion/react'
import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'

const PILLARS = [
  { key: 'import', tag: 'Maktab · مكتب', num: '01' },
  { key: 'validate', tag: 'Raqim · رقيم', num: '02' },
  { key: 'verify', tag: 'L1 + L2', num: '03' },
  { key: 'integrity', tag: 'Tasnif · تصنيف', num: '04' },
  { key: 'manuscript', tag: 'Sanad · سند', num: '05' },
  { key: 'export', tag: 'CSL · Export', num: '06' },
] as const

export function FeatureStrip() {
  const t = useTranslations('features')
  const home = useTranslations('home')
  const reduceMotion = useReducedMotion()

  return (
    <section className="py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-6">
          <div className="max-w-2xl">
            <h2 className="font-citation text-3xl font-semibold tracking-tight text-foreground">
              {home('featuresTitle')}
            </h2>
            <p className="mt-2 text-muted-foreground">{home('featuresSubtitle')}</p>
          </div>
          <Link
            href="/docs/how-to"
            className="text-sm font-medium text-primary hover:underline"
          >
            {t('readGuide')}
          </Link>
        </div>

        <div className="mt-10 divide-y divide-border border-b border-border">
          {PILLARS.map((item, idx) => (
            <motion.div
              key={item.key}
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
              className="grid gap-4 py-7 sm:grid-cols-12 sm:items-baseline"
            >
              <div className="flex items-baseline gap-3 sm:col-span-4">
                <span className="font-mono text-xs text-primary">{item.num}</span>
                <h3 className="font-citation text-lg font-semibold text-foreground">
                  {t(`${item.key}.title`)}
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground sm:col-span-6">
                {t(`${item.key}.body`)}
              </p>
              <div className="font-mono text-xs text-muted-foreground sm:col-span-2 sm:text-end">
                {item.tag}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
