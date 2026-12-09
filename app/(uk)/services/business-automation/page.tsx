import type { Metadata } from 'next'
import ServicePage from '../../../../components/ServicePage/ServicePage'
import { getDefaultServiceMetadata } from '../../../../lib/seo'
import { getServiceContent } from '../../../../lib/service-content'

export const metadata: Metadata = getDefaultServiceMetadata('business-automation')

export default function BusinessAutomationPage() {
  return <ServicePage content={getServiceContent('uk', 'business-automation')} />
}
