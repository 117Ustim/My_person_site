import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import InsightPage from '../../../../components/InsightPage/InsightPage'
import SiteShell from '../../../../components/SiteShell/SiteShell'
import { defaultLocale, isLocale, locales, type Locale } from '../../../../lib/locale-routing'
import { getLocalizedInsightMetadata } from '../../../../lib/insight-seo'
import { getInsightContent, insightSlugs, isInsightSlug } from '../../../../lib/insight-content'

type LocalizedInsightPageProps = { params: Promise<{ locale: string; slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return locales
    .filter(locale => locale !== defaultLocale)
    .flatMap(locale => insightSlugs.map(slug => ({ locale, slug })))
}

function resolveParams(value: { locale: string; slug: string }): { locale: Locale; slug: typeof insightSlugs[number] } {
  if (!isLocale(value.locale) || value.locale === defaultLocale || !isInsightSlug(value.slug)) notFound()
  return { locale: value.locale, slug: value.slug }
}

export async function generateMetadata({ params }: LocalizedInsightPageProps): Promise<Metadata> {
  const { locale, slug } = resolveParams(await params)
  return getLocalizedInsightMetadata(locale, slug)
}

export default async function LocalizedInsightPage({ params }: LocalizedInsightPageProps) {
  const { locale, slug } = resolveParams(await params)

  return (
    <SiteShell>
      <InsightPage content={getInsightContent(locale, slug)} />
    </SiteShell>
  )
}
