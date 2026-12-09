import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import InsightPage from '../../../../components/InsightPage/InsightPage'
import SiteShell from '../../../../components/SiteShell/SiteShell'
import { getDefaultInsightMetadata } from '../../../../lib/insight-seo'
import { getInsightContent, insightSlugs, isInsightSlug } from '../../../../lib/insight-content'

type InsightPageProps = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return insightSlugs.map(slug => ({ slug }))
}

function resolveSlug(value: string) {
  if (!isInsightSlug(value)) notFound()
  return value
}

export async function generateMetadata({ params }: InsightPageProps): Promise<Metadata> {
  return getDefaultInsightMetadata(resolveSlug((await params).slug))
}

export default async function UkrainianInsightPage({ params }: InsightPageProps) {
  const slug = resolveSlug((await params).slug)

  return (
    <SiteShell>
      <InsightPage content={getInsightContent('uk', slug)} />
    </SiteShell>
  )
}
