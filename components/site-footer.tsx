'use client'

import Image from 'next/image'
import { Link } from '@/i18n/navigation'
import { useLocale, useTranslations } from 'next-intl'
import { GITHUB_REPO } from '@/lib/github-release'

export function SiteFooter() {
  const t = useTranslations()
  const nav = useTranslations('nav')
  const isAr = useLocale() === 'ar'

  return (
    <footer className="mt-auto border-t border-border bg-card">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-3">
        <div>
          <div className="inline-flex items-center gap-2">
            <Image
              src="/media/art/nassila-mark.png"
              alt=""
              width={24}
              height={24}
              className="h-6 w-6 rounded"
            />
            {isAr ? (
              <span className="font-calligraphy-ar text-xl font-bold text-foreground">ناسيلا</span>
            ) : (
              <span className="font-citation text-xl font-semibold tracking-tight text-foreground">
                <span className="italic text-primary">N</span>assila
              </span>
            )}
          </div>
          <p className="mt-2 text-sm text-muted-foreground">{t('footer.tagline')}</p>
        </div>
        <div className="flex flex-col gap-2 text-sm">
          <Link href="/docs" className="text-muted-foreground hover:text-foreground">
            {nav('docs')}
          </Link>
          <Link href="/privacy" className="text-muted-foreground hover:text-foreground">
            {nav('privacy')}
          </Link>
          <Link href="/download" className="text-muted-foreground hover:text-foreground">
            {nav('download')}
          </Link>
          <a
            href={`https://github.com/${GITHUB_REPO}`}
            className="text-muted-foreground hover:text-foreground"
            target="_blank"
            rel="noopener noreferrer"
          >
            {nav('github')}
          </a>
        </div>
        <div className="text-sm text-muted-foreground">
          <p>{t('footer.license')}</p>
          <p className="mt-2">{t('footer.training')}</p>
        </div>
      </div>
    </footer>
  )
}
