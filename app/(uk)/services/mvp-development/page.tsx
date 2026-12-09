import type { Metadata } from 'next'
import ServicePage from '../../../../components/ServicePage/ServicePage'
import { getDefaultServiceMetadata } from '../../../../lib/seo'
import { getServiceContent } from '../../../../lib/service-content'

export const metadata: Metadata = getDefaultServiceMetadata('mvp-development')

export default function MvpDevelopmentPage() {
  return <ServicePage content={getServiceContent('uk', 'mvp-development')} />
}
