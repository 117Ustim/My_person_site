import type { Metadata } from 'next'
import ServicePage from '../../../../components/ServicePage/ServicePage'
import { getDefaultServiceMetadata } from '../../../../lib/seo'
import { getServiceContent } from '../../../../lib/service-content'

export const metadata: Metadata = getDefaultServiceMetadata('technical-seo')

export default function TechnicalSeoPage() {
  return <ServicePage content={getServiceContent('uk', 'technical-seo')} />
}
