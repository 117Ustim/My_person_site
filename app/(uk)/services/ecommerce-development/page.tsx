import type { Metadata } from 'next'
import ServicePage from '../../../../components/ServicePage/ServicePage'
import { getDefaultServiceMetadata } from '../../../../lib/seo'
import { getServiceContent } from '../../../../lib/service-content'

export const metadata: Metadata = getDefaultServiceMetadata('ecommerce-development')

export default function EcommerceDevelopmentPage() {
  return <ServicePage content={getServiceContent('uk', 'ecommerce-development')} />
}
