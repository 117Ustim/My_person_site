import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import InsightsIndexPage from '../../../components/InsightsIndexPage/InsightsIndexPage'
import SiteShell from '../../../components/SiteShell/SiteShell'
import { defaultLocale, isLocale, locales, type Locale } from '../../../lib/locale-routing'
import { getInsightsIndexMetadata } from '../../../lib/insight-seo'

type LocalizedInsightsPageProps = { params: Promise<{ locale: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return locales.filter(locale => locale !== defaultLocale).map(locale => ({ locale }))
}

function resolveLocale(value: string): Locale {
  if (!isLocale(value) || value === defaultLocale) notFound()
  return value
}

export async function generateMetadata({ params }: LocalizedInsightsPageProps): Promise<Metadata> {
  return getInsightsIndexMetadata(resolveLocale((await params).locale))
}

export default async function LocalizedInsightsPage({ params }: LocalizedInsightsPageProps) {
  return (
    <SiteShell>
      <InsightsIndexPage locale={resolveLocale((await params).locale)} />
    </SiteShell>
  )
}
