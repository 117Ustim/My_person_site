import { localizePath } from '../../lib/locale-routing'
import type { InsightContent } from '../../lib/insight-content'
import { siteUrl } from '../../lib/site-config'

export default function InsightStructuredData({ content }: { content: InsightContent }) {
  const articleUrl = new URL(localizePath(content.locale, content.path), siteUrl).toString()
  const homeUrl = new URL(localizePath(content.locale, '/'), siteUrl).toString()
  const insightsUrl = new URL(localizePath(content.locale, '/insights'), siteUrl).toString()
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': `${articleUrl}#article`,
        headline: content.title,
        description: content.metaDescription,
        url: articleUrl,
        mainEntityOfPage: articleUrl,
        articleSection: content.breadcrumbSection,
        author: { '@id': `${siteUrl}#service` },
        publisher: { '@id': `${siteUrl}#service` },
        inLanguage: content.locale,
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${articleUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: content.breadcrumbHome, item: homeUrl },
          { '@type': 'ListItem', position: 2, name: content.breadcrumbSection, item: insightsUrl },
          { '@type': 'ListItem', position: 3, name: content.breadcrumbCurrent, item: articleUrl },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${articleUrl}#faq`,
        mainEntity: content.faq.map(item => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      },
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  )
}
