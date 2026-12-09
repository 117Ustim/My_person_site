import type { Metadata } from 'next'
import ServicePage from '../../../../components/ServicePage/ServicePage'
import { getDefaultServiceMetadata } from '../../../../lib/seo'
import { getServiceContent } from '../../../../lib/service-content'

export const metadata: Metadata = getDefaultServiceMetadata('website-optimization')

export default function WebsiteOptimizationPage() {
  return <ServicePage content={getServiceContent('uk', 'website-optimization')} />
}
