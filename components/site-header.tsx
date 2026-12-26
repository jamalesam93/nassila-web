'use client'

import Image from 'next/image'
import { Link } from '@/i18n/navigation'
import { useLocale, useTranslations } from 'next-intl'
import { LocaleSwitcher } from './locale-switcher'
import { ThemeToggle } from './theme-toggle'
import { useState, useCallback, useEffect } from 'react'

export function SiteHeader() {
  const t = useTranslations('nav')
  const locale = useLocale()
  const isAr = locale === 'ar'
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = useCallback(() => setMenuOpen(false), [])

  /* Close on Escape */
  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeMenu()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen, closeMenu])

  const links = [
    { href: '/features' as const, label: t('features') },
    { href: '/docs/how-to' as const, label: t('docs') },
    { href: '/changelog' as const, label: t('changelog') },
    { href: '/about' as const, label: t('about') },
  ]

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="group inline-flex items-center gap-2.5 text-foreground">
          <Image
            src="/media/art/nassila-mark.png"
            alt=""
            width={28}
            height={28}
            className="h-7 w-7 rounded-md shadow-xs"
          />
          {isAr ? (
            <span className="font-calligraphy-ar text-2xl font-bold leading-none text-foreground">
              ناسيلا
            </span>
          ) : (
            <span className="font-citation text-2xl font-semibold leading-none tracking-tight text-foreground">
              <span className="italic text-primary">N</span>assila
            </span>
          )}
        </Link>
        <nav className="hidden items-center gap-5 text-sm text-muted-foreground md:flex">
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="transition-colors hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <LocaleSwitcher />
          <ThemeToggle />

          {/* Mobile hamburger */}
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border text-muted-foreground transition-colors hover:bg-accent hover:text-foreground md:hidden"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
          >
            {menuOpen ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>

          <Link
            href="/download"
            className="hidden rounded-md bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 sm:inline-block"
          >
            {t('download')}
          </Link>
        </div>
      </div>

      {/* Mobile nav panel */}
      {menuOpen && (
        <nav
          id="mobile-nav"
          className="border-t border-border bg-background px-4 pb-4 pt-3 md:hidden"
        >
          <div className="flex flex-col gap-3 text-sm">
            {links.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-md px-3 py-2 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                onClick={closeMenu}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/download"
              className="rounded-md bg-primary px-3 py-2 text-center text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
              onClick={closeMenu}
            >
              {t('download')}
            </Link>
          </div>
        </nav>
      )}
    </header>
  )
}
