import type { Metadata } from 'next'
import ServicePage from '../../../../components/ServicePage/ServicePage'
import { getDefaultServiceMetadata } from '../../../../lib/seo'
import { getServiceContent } from '../../../../lib/service-content'

export const metadata: Metadata = getDefaultServiceMetadata('web-application-development')

export default function WebApplicationDevelopmentPage() {
  return <ServicePage content={getServiceContent('uk', 'web-application-development')} />
}
