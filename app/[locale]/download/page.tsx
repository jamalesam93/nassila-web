import { setRequestLocale } from 'next-intl/server'
import { getTranslations } from 'next-intl/server'
import { LiveReleaseBadge } from '@/components/home/live-release-badge'
import { CURRENT_RELEASE } from '@/lib/release-train'
import { fetchLatestRelease, GITHUB_REPO, RELEASES_LATEST } from '@/lib/github-release'
import type { Locale } from '@/i18n/routing'

type Props = { params: Promise<{ locale: Locale }> }

export default async function DownloadPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations({ locale, namespace: 'download' })
  const release = await fetchLatestRelease()
  const ver = release?.tagName?.replace(/^v/i, '') ?? CURRENT_RELEASE.version
  const tag = `v${ver}`
  const baseDownload = `https://github.com/${GITHUB_REPO}/releases/download/${tag}`

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Nassila',
    operatingSystem: 'Windows 10+',
    applicationCategory: 'DesktopApplication',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    downloadUrl: release?.downloadUrl ?? RELEASES_LATEST,
    softwareVersion: ver,
    license: `https://github.com/${GITHUB_REPO}/blob/main/LICENSE`,
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-6">
        <div>
          <h1 className="font-citation text-3xl font-semibold tracking-tight sm:text-4xl">
            {t('title')}
          </h1>
          <p className="mt-2 max-w-2xl text-muted-foreground">{t('subtitle')}</p>
        </div>
        <div className="flex flex-wrap items-center gap-3 text-sm">
          <LiveReleaseBadge unavailableLabel={tag} />
          <span className="text-muted-foreground">
            {locale === 'ar' ? CURRENT_RELEASE.codenameAr : CURRENT_RELEASE.codenameEn}
          </span>
        </div>
      </div>

      {/* Three Clean Windows Distribution Tiers */}
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        <div className="flex flex-col justify-between rounded-xl border-2 border-primary bg-card p-6">
          <div>
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-citation text-lg font-semibold text-foreground">
                {t('tierNsisTitle')}
              </h2>
              <span className="rounded bg-primary/12 px-2 py-0.5 text-xs font-medium text-primary">
                {t('recommended')}
              </span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {t('tierNsisBody')}
            </p>
            <p className="ltr-isolate mt-4 font-mono text-xs text-muted-foreground">
              Nassila_{ver}_x64-setup.exe · ~10.4 MB
            </p>
          </div>
          <a
            href={`${baseDownload}/Nassila_${ver}_x64-setup.exe`}
            className="mt-6 inline-flex w-full items-center justify-center rounded-md bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            target="_blank"
            rel="noopener noreferrer"
          >
            {t('tierNsisCta')}
          </a>
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-border bg-card p-6">
          <div>
            <h2 className="font-citation text-lg font-semibold text-foreground">
              {t('tierMsiTitle')}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {t('tierMsiBody')}
            </p>
            <p className="ltr-isolate mt-4 font-mono text-xs text-muted-foreground">
              Nassila_{ver}_x64_en-US.msi · ~15.1 MB
            </p>
          </div>
          <a
            href={`${baseDownload}/Nassila_${ver}_x64_en-US.msi`}
            className="mt-6 inline-flex w-full items-center justify-center rounded-md border border-border bg-background px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-accent"
            target="_blank"
            rel="noopener noreferrer"
          >
            {t('tierMsiCta')}
          </a>
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-border bg-card p-6">
          <div>
            <h2 className="font-citation text-lg font-semibold text-foreground">
              {t('tierPortableTitle')}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {t('tierPortableBody')}
            </p>
            <p className="ltr-isolate mt-4 font-mono text-xs text-muted-foreground">
              nassila-portable.exe · ~34 MB
            </p>
          </div>
          <a
            href={`${baseDownload}/nassila-portable.exe`}
            className="mt-6 inline-flex w-full items-center justify-center rounded-md border border-border bg-background px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-accent"
            target="_blank"
            rel="noopener noreferrer"
          >
            {t('tierPortableCta')}
          </a>
        </div>
      </div>

      <div className="mt-12 grid gap-8 border-t border-border pt-10 md:grid-cols-2">
        <section>
          <h2 className="font-citation text-lg font-semibold">{t('requirements')}</h2>
          <ul className="mt-3 list-disc space-y-2 ps-5 text-sm text-muted-foreground">
            <li>{t('reqOs')}</li>
            <li>{t('reqRam')}</li>
            <li>{t('reqDisk')}</li>
          </ul>
        </section>

        <section>
          <h2 className="font-citation text-lg font-semibold">{t('install')}</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{t('installSteps')}</p>
          <p className="mt-4 text-xs text-muted-foreground">
            {t('source')}:{' '}
            <a
              href={`https://github.com/${GITHUB_REPO}/releases/latest`}
              className="text-primary hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              github.com/{GITHUB_REPO}/releases
            </a>{' '}
            · {t('mit')}
          </p>
        </section>
      </div>
    </div>
  )
}
