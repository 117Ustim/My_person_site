import type { Metadata } from 'next'
import InsightsIndexPage from '../../../components/InsightsIndexPage/InsightsIndexPage'
import SiteShell from '../../../components/SiteShell/SiteShell'
import { getDefaultInsightsIndexMetadata } from '../../../lib/insight-seo'

export const metadata: Metadata = getDefaultInsightsIndexMetadata()

export default function UkrainianInsightsPage() {
  return (
    <SiteShell>
      <InsightsIndexPage locale="uk" />
    </SiteShell>
  )
}
