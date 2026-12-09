import type { Metadata } from 'next'
import HomePageContent from '../../components/HomePageContent/HomePageContent'
import SiteShell from '../../components/SiteShell/SiteShell'
import { defaultLocale } from '../../lib/locale-routing'
import { getDefaultPageMetadata } from '../../lib/seo'

export const metadata: Metadata = getDefaultPageMetadata('home')

export default function HomePage() {
  return (
    <SiteShell>
      <HomePageContent locale={defaultLocale} />
    </SiteShell>
  )
}
