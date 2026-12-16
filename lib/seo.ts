import type { Metadata } from 'next'
import { defaultLocale, localizePath, locales, type Locale } from './locale-routing'
import type { PortfolioCaseSlug } from './portfolio-case-content'
import { getPortfolioCaseContent } from './portfolio-case-content'
import { siteUrl } from './site-config'
import type { CoreServiceSlug, P1ServiceSlug, P2ServiceSlug, ServiceSlug } from './service-content'

export type SeoPage = 'home' | 'portfolio' | 'about'

type SeoPageData = {
  path: string
  title: string
  description: string
  openGraphLocale: string
}

const pageSeo: Record<Locale, Record<SeoPage, SeoPageData>> = {
  uk: {
    home: {
      path: '/',
      title: 'Розробка сайтів, CRM і мобільних застосунків для бізнесу | AU Studio',
      description: 'Сайти, CRM-системи та мобільні застосунки для бізнесу в Україні та за кордоном — від структури й дизайну до backend, інтеграцій і запуску.',
      openGraphLocale: 'uk_UA',
    },
    portfolio: {
      path: '/portfolio',
      title: 'Портфоліо: сайти, CRM-системи та мобільні застосунки | AU Studio',
      description: 'Портфоліо цифрових продуктів для бізнесу: сайти, CRM-системи, внутрішні кабінети та мобільні застосунки.',
      openGraphLocale: 'uk_UA',
    },
    about: {
      path: '/about',
      title: 'Full-stack розробник: сайти, CRM і мобільні застосунки | AU Studio',
      description: 'Full-stack розробник, який створює сайти, CRM-системи та мобільні застосунки від структури й дизайну до backend, інтеграцій і запуску.',
      openGraphLocale: 'uk_UA',
    },
  },
  ru: {
    home: {
      path: '/',
      title: 'Разработка сайтов, CRM и мобильных приложений для бизнеса | AU Studio',
      description: 'Сайты, CRM-системы и мобильные приложения для бизнеса в Украине и за рубежом — от структуры и дизайна до backend, интеграций и запуска.',
      openGraphLocale: 'ru_RU',
    },
    portfolio: {
      path: '/portfolio',
      title: 'Портфолио: сайты, CRM-системы и мобильные приложения | AU Studio',
      description: 'Портфолио цифровых продуктов для бизнеса: сайты, CRM-системы, внутренние кабинеты и мобильные приложения.',
      openGraphLocale: 'ru_RU',
    },
    about: {
      path: '/about',
      title: 'Full-stack разработчик: сайты, CRM и мобильные приложения | AU Studio',
      description: 'Full-stack разработчик, который создаёт сайты, CRM-системы и мобильные приложения от структуры и дизайна до backend, интеграций и запуска.',
      openGraphLocale: 'ru_RU',
    },
  },
  en: {
    home: {
      path: '/',
      title: 'Website, CRM and Mobile App Development Services | AU Studio',
      description: 'Website development, custom CRM systems, and mobile app development for businesses in the US and worldwide — from structure and design to backend, integrations, and launch.',
      openGraphLocale: 'en_US',
    },
    portfolio: {
      path: '/portfolio',
      title: 'Portfolio: Websites, CRM Systems and Mobile Apps | AU Studio',
      description: 'A portfolio of digital products for businesses: websites, CRM systems, internal workspaces, and mobile applications.',
      openGraphLocale: 'en_US',
    },
    about: {
      path: '/about',
      title: 'Full-stack Developer: Websites, CRM and Mobile Apps | AU Studio',
      description: 'A full-stack developer creating websites, CRM systems, and mobile apps from structure and design to backend, integrations, and launch.',
      openGraphLocale: 'en_US',
    },
  },
}

const serviceSeo: Record<Locale, Record<CoreServiceSlug, SeoPageData>> = {
  uk: {
    'crm-development': {
      path: '/services/crm-development',
      title: 'Розробка CRM-систем на замовлення | AU Studio',
      description: 'Індивідуальна розробка CRM-систем для бізнесу: клієнти, заявки, автоматизація процесів, фінанси, звітність та інтеграції.',
      openGraphLocale: 'uk_UA',
    },
    'web-development': {
      path: '/services/web-development',
      title: 'Розробка сайтів під ключ в Україні | AU Studio',
      description: 'Розробка сайтів під ключ для бізнесу: корпоративні сайти, лендинги та інтернет-магазини з індивідуальним дизайном, інтеграціями й запуском.',
      openGraphLocale: 'uk_UA',
    },
    'mobile-app-development': {
      path: '/services/mobile-app-development',
      title: 'Розробка мобільних застосунків для iOS та Android | AU Studio',
      description: 'Індивідуальна розробка мобільних застосунків для iOS та Android: дизайн, функціональність, інтеграції, тестування та підготовка до публікації.',
      openGraphLocale: 'uk_UA',
    },
  },
  ru: {
    'crm-development': {
      path: '/services/crm-development',
      title: 'Разработка CRM-систем на заказ | AU Studio',
      description: 'Индивидуальная разработка CRM-систем для бизнеса: клиенты, заявки, автоматизация процессов, финансы, отчётность и интеграции.',
      openGraphLocale: 'ru_RU',
    },
    'web-development': {
      path: '/services/web-development',
      title: 'Разработка сайтов под ключ в Украине | AU Studio',
      description: 'Разработка сайтов под ключ для бизнеса: корпоративные сайты, лендинги и интернет-магазины с индивидуальным дизайном, интеграциями и запуском.',
      openGraphLocale: 'ru_RU',
    },
    'mobile-app-development': {
      path: '/services/mobile-app-development',
      title: 'Разработка мобильных приложений для iOS и Android | AU Studio',
      description: 'Индивидуальная разработка мобильных приложений для iOS и Android: дизайн, функциональность, интеграции, тестирование и подготовка к публикации.',
      openGraphLocale: 'ru_RU',
    },
  },
  en: {
    'crm-development': {
      path: '/services/crm-development',
      title: 'Custom CRM Development Services | AU Studio',
      description: 'Custom CRM development tailored to your business workflows, including customer management, automation, integrations, roles, and reporting.',
      openGraphLocale: 'en_US',
    },
    'web-development': {
      path: '/services/web-development',
      title: 'Custom Website Development Services | AU Studio',
      description: 'Custom website development services for businesses worldwide: corporate websites, landing pages, online stores, integrations, and launch support.',
      openGraphLocale: 'en_US',
    },
    'mobile-app-development': {
      path: '/services/mobile-app-development',
      title: 'Custom Mobile App Development for iOS & Android | AU Studio',
      description: 'Custom mobile app development for iOS and Android, including UI/UX design, React Native, backend integrations, testing, and release preparation.',
      openGraphLocale: 'en_US',
    },
  },
}

const p1ServiceSeo: Record<Locale, Record<P1ServiceSlug, SeoPageData>> = {
  uk: {
    'web-application-development': {
      path: '/services/web-application-development',
      title: 'Розробка вебзастосунків на замовлення | AU Studio',
      description: 'Індивідуальна розробка вебзастосунків, онлайн-сервісів, особистих кабінетів та вебплатформ із бізнес-логікою й інтеграціями.',
      openGraphLocale: 'uk_UA',
    },
    'business-automation': {
      path: '/services/business-automation',
      title: 'Автоматизація бізнес-процесів | AU Studio',
      description: 'Індивідуальна автоматизація бізнесу: заявки, замовлення, робочі процеси, звітність та інтеграція цифрових систем.',
      openGraphLocale: 'uk_UA',
    },
    'ecommerce-development': {
      path: '/services/ecommerce-development',
      title: 'Розробка інтернет-магазинів під ключ | AU Studio',
      description: 'Створення інтернет-магазинів з нуля: індивідуальний дизайн, каталог товарів, інтеграції та SEO-підготовка.',
      openGraphLocale: 'uk_UA',
    },
    'mvp-development': {
      path: '/services/mvp-development',
      title: 'Розробка MVP для цифрових продуктів | AU Studio',
      description: 'Розробка MVP для перевірки цифрової ідеї: пріоритетні сценарії, перша версія, інтеграції, тестування та запуск.',
      openGraphLocale: 'uk_UA',
    },
  },
  ru: {
    'web-application-development': {
      path: '/services/web-application-development',
      title: 'Разработка веб-приложений на заказ | AU Studio',
      description: 'Индивидуальная разработка веб-приложений, онлайн-сервисов, личных кабинетов и веб-платформ с бизнес-логикой и интеграциями.',
      openGraphLocale: 'ru_RU',
    },
    'business-automation': {
      path: '/services/business-automation',
      title: 'Автоматизация бизнес-процессов | AU Studio',
      description: 'Индивидуальная автоматизация бизнеса: заявки, заказы, рабочие процессы, отчётность и интеграция цифровых систем.',
      openGraphLocale: 'ru_RU',
    },
    'ecommerce-development': {
      path: '/services/ecommerce-development',
      title: 'Разработка интернет-магазинов под ключ | AU Studio',
      description: 'Создание интернет-магазинов с нуля: индивидуальный дизайн, каталог товаров, интеграции и SEO-подготовка.',
      openGraphLocale: 'ru_RU',
    },
    'mvp-development': {
      path: '/services/mvp-development',
      title: 'Разработка MVP для цифровых продуктов | AU Studio',
      description: 'Разработка MVP для проверки цифровой идеи: приоритетные сценарии, первая версия, интеграции, тестирование и запуск.',
      openGraphLocale: 'ru_RU',
    },
  },
  en: {
    'web-application-development': {
      path: '/services/web-application-development',
      title: 'Custom Web Application Development Services | AU Studio',
      description: 'Custom web application development for businesses, including client portals, online services, dashboards, backend systems, and API integrations.',
      openGraphLocale: 'en_US',
    },
    'business-automation': {
      path: '/services/business-automation',
      title: 'Business Process Automation Services | AU Studio',
      description: 'Custom business process automation services to reduce manual work, streamline workflows, connect systems, and improve operational visibility.',
      openGraphLocale: 'en_US',
    },
    'ecommerce-development': {
      path: '/services/ecommerce-development',
      title: 'Custom E-commerce Website Development | AU Studio',
      description: 'Custom ecommerce website development with responsive design, product catalogs, checkout, integrations, and SEO foundations.',
      openGraphLocale: 'en_US',
    },
    'mvp-development': {
      path: '/services/mvp-development',
      title: 'MVP Development for Digital Products | AU Studio',
      description: 'MVP development for validating digital ideas: priority flows, first release, integrations, testing, and launch preparation.',
      openGraphLocale: 'en_US',
    },
  },
}

const p2ServiceSeo: Record<Locale, Record<P2ServiceSlug, SeoPageData>> = {
  uk: {
    'saas-development': {
      path: '/services/saas-development',
      title: 'Розробка SaaS-продуктів на замовлення | AU Studio',
      description: 'Індивідуальна розробка SaaS-продуктів: робочі простори, ролі, підписки, інтеграції та архітектура для розвитку сервісу.',
      openGraphLocale: 'uk_UA',
    },
    'website-redesign': {
      path: '/services/website-redesign',
      title: 'Редизайн та оновлення сайтів | AU Studio',
      description: 'Професійний редизайн сайтів: оновлення дизайну, UX/UI, структури, мобільної версії та технічної реалізації з урахуванням SEO.',
      openGraphLocale: 'uk_UA',
    },
    'website-maintenance': {
      path: '/services/website-maintenance',
      title: 'Технічна підтримка та обслуговування сайтів | AU Studio',
      description: 'Технічна підтримка сайтів: виправлення помилок, оновлення функціональності, разове обслуговування та регулярний супровід.',
      openGraphLocale: 'uk_UA',
    },
    'technical-seo': {
      path: '/services/technical-seo',
      title: 'Технічне SEO та SEO-аудит сайтів | AU Studio',
      description: 'Технічний SEO-аудит сайтів: індексація, структура, метадані, hreflang, canonical та впровадження необхідних виправлень.',
      openGraphLocale: 'uk_UA',
    },
    'website-optimization': {
      path: '/services/website-optimization',
      title: 'Оптимізація швидкості сайту та Core Web Vitals | AU Studio',
      description: 'Професійна оптимізація швидкості сайтів: Core Web Vitals, JavaScript, зображення, React, Next.js та контрольні вимірювання.',
      openGraphLocale: 'uk_UA',
    },
  },
  ru: {
    'saas-development': {
      path: '/services/saas-development',
      title: 'Разработка SaaS-продуктов на заказ | AU Studio',
      description: 'Индивидуальная разработка SaaS-продуктов: рабочие пространства, роли, подписки, интеграции и архитектура для развития сервиса.',
      openGraphLocale: 'ru_RU',
    },
    'website-redesign': {
      path: '/services/website-redesign',
      title: 'Редизайн и обновление сайтов | AU Studio',
      description: 'Профессиональный редизайн сайтов: обновление дизайна, UX/UI, структуры, мобильной версии и технической реализации с учётом SEO.',
      openGraphLocale: 'ru_RU',
    },
    'website-maintenance': {
      path: '/services/website-maintenance',
      title: 'Техническая поддержка и обслуживание сайтов | AU Studio',
      description: 'Техническая поддержка сайтов: исправление ошибок, обновление функциональности, разовое обслуживание и регулярное сопровождение.',
      openGraphLocale: 'ru_RU',
    },
    'technical-seo': {
      path: '/services/technical-seo',
      title: 'Техническое SEO и SEO-аудит сайтов | AU Studio',
      description: 'Технический SEO-аудит сайтов: индексация, структура, метаданные, hreflang, canonical и внедрение необходимых исправлений.',
      openGraphLocale: 'ru_RU',
    },
    'website-optimization': {
      path: '/services/website-optimization',
      title: 'Оптимизация скорости сайта и Core Web Vitals | AU Studio',
      description: 'Профессиональная оптимизация скорости сайтов: Core Web Vitals, JavaScript, изображения, React, Next.js и контрольные измерения.',
      openGraphLocale: 'ru_RU',
    },
  },
  en: {
    'saas-development': {
      path: '/services/saas-development',
      title: 'Custom SaaS Development Services | AU Studio',
      description: 'Custom SaaS product development with multi-tenant architecture when required, user management, subscription billing, integrations, and scalable design.',
      openGraphLocale: 'en_US',
    },
    'website-redesign': {
      path: '/services/website-redesign',
      title: 'Professional Website Redesign Services | AU Studio',
      description: 'Custom website redesign services to improve usability, visual design, mobile experience, and performance with careful SEO migration planning.',
      openGraphLocale: 'en_US',
    },
    'website-maintenance': {
      path: '/services/website-maintenance',
      title: 'Website Maintenance and Support Services | AU Studio',
      description: 'Professional website maintenance and technical support, including bug fixes, content updates, integrations, and ongoing website improvements.',
      openGraphLocale: 'en_US',
    },
    'technical-seo': {
      path: '/services/technical-seo',
      title: 'Technical SEO Audit & Implementation Services | AU Studio',
      description: 'Technical SEO audits and implementation for custom websites, covering crawlability, indexing, site architecture, JavaScript SEO, and technical fixes.',
      openGraphLocale: 'en_US',
    },
    'website-optimization': {
      path: '/services/website-optimization',
      title: 'Website Performance Optimization Services | AU Studio',
      description: 'Website performance optimization for custom websites, including Core Web Vitals, React, Next.js, JavaScript, images, and measurable improvements.',
      openGraphLocale: 'en_US',
    },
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

export function getPageMetadata(locale: Locale, page: SeoPage): Metadata {
  const data = pageSeo[locale][page]
  const canonicalPath = localizePath(locale, data.path)
  const canonicalUrl = absoluteUrl(canonicalPath)
  const localizedUrls = getLocalizedUrls(data.path)

  return {
    title: data.title,
    description: data.description,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        ...localizedUrls,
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
      images: [
        {
          url: absoluteUrl('/og-image.png'),
          width: 1200,
          height: 630,
          alt: 'AU Studio — digital products and development',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: data.title,
      description: data.description,
      images: [absoluteUrl('/og-image.png')],
    },
  }
}

export function getLocalizedPageMetadata(locale: Locale, page: SeoPage): Metadata {
  return getPageMetadata(locale, page)
}

export function getDefaultPageMetadata(page: SeoPage): Metadata {
  return getPageMetadata(defaultLocale, page)
}

export function getServiceMetadata(locale: Locale, service: ServiceSlug): Metadata {
  const data = serviceSeo[locale][service as CoreServiceSlug]
    ?? p1ServiceSeo[locale][service as P1ServiceSlug]
    ?? p2ServiceSeo[locale][service as P2ServiceSlug]

  if (!data) {
    throw new Error(`Unknown service metadata: ${service}`)
  }
  const canonicalPath = localizePath(locale, data.path)
  const canonicalUrl = absoluteUrl(canonicalPath)
  const localizedUrls = Object.fromEntries(
    locales.map(item => [item, absoluteUrl(localizePath(item, data.path))]),
  )

  return {
    title: data.title,
    description: data.description,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        ...localizedUrls,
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
      images: [
        {
          url: absoluteUrl('/og-image.png'),
          width: 1200,
          height: 630,
          alt: 'AU Studio — digital products and development',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: data.title,
      description: data.description,
      images: [absoluteUrl('/og-image.png')],
    },
  }
}

export function getLocalizedServiceMetadata(locale: Locale, service: ServiceSlug): Metadata {
  return getServiceMetadata(locale, service)
}

export function getDefaultServiceMetadata(service: ServiceSlug): Metadata {
  return getServiceMetadata(defaultLocale, service)
}

export function getPortfolioCaseMetadata(locale: Locale, project: PortfolioCaseSlug): Metadata {
  const data = getPortfolioCaseContent(locale, project)
  const canonicalPath = localizePath(locale, data.path)
  const canonicalUrl = absoluteUrl(canonicalPath)
  const localizedUrls = Object.fromEntries(
    locales.map(item => [item, absoluteUrl(localizePath(item, data.path))]),
  )

  return {
    title: data.metaTitle,
    description: data.metaDescription,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        ...localizedUrls,
        'x-default': absoluteUrl(data.path),
      },
    },
    openGraph: {
      title: data.metaTitle,
      description: data.metaDescription,
      url: canonicalUrl,
      siteName: 'AU Studio',
      type: 'article',
      locale: locale === 'uk' ? 'uk_UA' : locale === 'ru' ? 'ru_RU' : 'en_US',
      images: [{ url: absoluteUrl(data.heroImage), alt: data.imageAlt }],
    },
    twitter: {
      card: 'summary_large_image',
      title: data.metaTitle,
      description: data.metaDescription,
      images: [absoluteUrl(data.heroImage)],
    },
  }
}

export function getLocalizedPortfolioCaseMetadata(locale: Locale, project: PortfolioCaseSlug): Metadata {
  return getPortfolioCaseMetadata(locale, project)
}

export function getDefaultPortfolioCaseMetadata(project: PortfolioCaseSlug): Metadata {
  return getPortfolioCaseMetadata(defaultLocale, project)
}
