import type { Metadata } from 'next'
import ServicePage from '../../../../components/ServicePage/ServicePage'
import { getDefaultServiceMetadata } from '../../../../lib/seo'
import { getServiceContent } from '../../../../lib/service-content'

export const metadata: Metadata = getDefaultServiceMetadata('website-maintenance')

export default function WebsiteMaintenancePage() {
  return <ServicePage content={getServiceContent('uk', 'website-maintenance')} />
}
