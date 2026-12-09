import type { Metadata } from 'next'
import { defaultLocale, localizePath, locales, type Locale } from './locale-routing'
import { getInsightContent, type InsightSlug } from './insight-content'
import { siteUrl } from './site-config'

type InsightIndexSeo = {
  path: string
  title: string
  description: string
  openGraphLocale: string
}

const insightIndexSeo: Record<Locale, InsightIndexSeo> = {
  uk: {
    path: '/insights',
    title: 'Інсайти про сайти, CRM, автоматизацію та SEO | AU Studio',
    description: 'Практичні матеріали про розробку сайтів, CRM, вебзастосунки, автоматизацію бізнесу, технічне SEO та Core Web Vitals.',
    openGraphLocale: 'uk_UA',
  },
  ru: {
    path: '/insights',
    title: 'Инсайты о сайтах, CRM, автоматизации и SEO | AU Studio',
    description: 'Практические материалы о разработке сайтов, CRM, веб-приложениях, автоматизации бизнеса, техническом SEO и Core Web Vitals.',
    openGraphLocale: 'ru_RU',
  },
  en: {
    path: '/insights',
    title: 'Insights on Websites, CRM, Automation and SEO | AU Studio',
    description: 'Practical articles about website development, CRM systems, web applications, business automation, technical SEO, and Core Web Vitals.',
    openGraphLocale: 'en_US',
  },
}

function absoluteUrl(pathname: string) {
  return new URL(pathname, siteUrl).toString()
}

function getLocalizedUrls(pathname: string) {
  return Object.fromEntries(
    locales.map(locale => [locale, absoluteUrl(localizePath(locale, pathname))]),
  )
}

function getOpenGraphLocale(locale: Locale) {
  return locale === 'uk' ? 'uk_UA' : locale === 'ru' ? 'ru_RU' : 'en_US'
}

function getIndexMetadata(locale: Locale): Metadata {
  const data = insightIndexSeo[locale]
  const canonicalPath = localizePath(locale, data.path)
  const canonicalUrl = absoluteUrl(canonicalPath)

  return {
    title: data.title,
    description: data.description,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        ...getLocalizedUrls(data.path),
        'x-default': absoluteUrl(data.path),
      },
    },
    openGraph: {
      title: data.title,
      description: data.description,
      url: canonicalUrl,
      siteName: 'AU Studio',
      type: 'website',
      locale: data.openGraphLocale,
      images: [{
        url: absoluteUrl('/og-image.png'),
        width: 1200,
        height: 630,
        alt: 'AU Studio — digital products and development',
      }],
    },
    twitter: {
      card: 'summary_large_image',
      title: data.title,
      description: data.description,
      images: [absoluteUrl('/og-image.png')],
    },
  }
}

export function getInsightsIndexMetadata(locale: Locale): Metadata {
  return getIndexMetadata(locale)
}

export function getDefaultInsightsIndexMetadata(): Metadata {
  return getIndexMetadata(defaultLocale)
}

export function getInsightMetadata(locale: Locale, slug: InsightSlug): Metadata {
  const content = getInsightContent(locale, slug)
  const canonicalPath = localizePath(locale, content.path)
  const canonicalUrl = absoluteUrl(canonicalPath)

  return {
    title: content.metaTitle,
    description: content.metaDescription,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        ...getLocalizedUrls(content.path),
        'x-default': absoluteUrl(content.path),
      },
    },
    openGraph: {
      title: content.metaTitle,
      description: content.metaDescription,
      url: canonicalUrl,
      siteName: 'AU Studio',
      type: 'article',
      locale: getOpenGraphLocale(locale),
      images: [{
        url: absoluteUrl('/og-image.png'),
        width: 1200,
        height: 630,
        alt: 'AU Studio — digital products and development',
      }],
    },
    twitter: {
      card: 'summary_large_image',
      title: content.metaTitle,
      description: content.metaDescription,
      images: [absoluteUrl('/og-image.png')],
    },
  }
}

export function getLocalizedInsightMetadata(locale: Locale, slug: InsightSlug): Metadata {
  return getInsightMetadata(locale, slug)
}

export function getDefaultInsightMetadata(slug: InsightSlug): Metadata {
  return getInsightMetadata(defaultLocale, slug)
}
