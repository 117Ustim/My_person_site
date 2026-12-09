import type { MetadataRoute } from 'next'
import { defaultLocale, localizePath, locales } from '../lib/locale-routing'
import { insightSlugs } from '../lib/insight-content'
import { portfolioCaseSlugs } from '../lib/portfolio-case-content'
import { pageRoutes } from '../lib/site-content'
import { siteUrl } from '../lib/site-config'
import { serviceSlugs } from '../lib/service-content'

export default function sitemap(): MetadataRoute.Sitemap {
  if (process.env.VERCEL_ENV === 'preview') {
    return []
  }

  const basePaths = [
    ...pageRoutes.map(route => route.path),
    '/insights',
    ...insightSlugs.map(slug => `/insights/${slug}`),
    ...serviceSlugs.map(slug => `/services/${slug}`),
    ...portfolioCaseSlugs.map(project => `/portfolio/${project}`),
  ]
  const routes = basePaths.flatMap(path => [
    path,
    ...locales
      .filter(locale => locale !== defaultLocale)
      .map(locale => localizePath(locale, path)),
  ])
  return routes.map(path => ({
    url: new URL(path, siteUrl).toString(),
    changeFrequency: 'monthly',
    priority: path === '/' ? 1 : 0.7,
  }))
}
