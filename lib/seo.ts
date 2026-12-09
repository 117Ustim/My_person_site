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
      description: 'Проєктую та розробляю CRM-системи під бізнес-процеси: клієнти, заявки, записи, оплати, ролі, звіти та інтеграції.',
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
      description: 'Створюю мобільні застосунки для бізнесу: MVP, iOS та Android, авторизація, API, push-сповіщення, аналітика та підготовка до запуску.',
      openGraphLocale: 'uk_UA',
    },
  },
  ru: {
    'crm-development': {
      path: '/services/crm-development',
      title: 'Разработка CRM-систем на заказ | AU Studio',
      description: 'Проектирую и разрабатываю CRM-системы под бизнес-процессы: клиенты, заявки, записи, оплаты, роли, отчёты и интеграции.',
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
      description: 'Создаю мобильные приложения для бизнеса: MVP, iOS и Android, авторизация, API, push-уведомления, аналитика и подготовка к запуску.',
      openGraphLocale: 'ru_RU',
    },
  },
  en: {
    'crm-development': {
      path: '/services/crm-development',
      title: 'Custom CRM Development Services | AU Studio',
      description: 'I design and develop custom CRM systems for business processes, including customers, leads, appointments, payments, roles, reports, and integrations.',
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
      title: 'Custom Mobile App Development Services | AU Studio',
      description: 'Custom mobile app development services for businesses: iOS, Android, cross-platform products, APIs, push notifications, and launch preparation.',
      openGraphLocale: 'en_US',
    },
  },
}

const p1ServiceSeo: Record<Locale, Record<P1ServiceSlug, SeoPageData>> = {
  uk: {
    'web-application-development': {
      path: '/services/web-application-development',
      title: 'Розробка вебзастосунків і вебплатформ | AU Studio',
      description: 'Розробка вебзастосунків для бізнесу: особисті кабінети, адмінпанелі, внутрішні системи, API, ролі та інтеграції.',
      openGraphLocale: 'uk_UA',
    },
    'business-automation': {
      path: '/services/business-automation',
      title: 'Автоматизація бізнес-процесів | AU Studio',
      description: 'Автоматизація заявок, записів, статусів, повідомлень і звітів у CRM, вебзастосунках та внутрішніх системах.',
      openGraphLocale: 'uk_UA',
    },
    'ecommerce-development': {
      path: '/services/ecommerce-development',
      title: 'Розробка інтернет-магазинів і e-commerce сайтів | AU Studio',
      description: 'Розробка інтернет-магазинів і каталогів: структура, картки товарів, кошик, замовлення, інтеграції та SEO-основа.',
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
      title: 'Разработка веб-приложений и веб-платформ | AU Studio',
      description: 'Разработка веб-приложений для бизнеса: личные кабинеты, админ-панели, внутренние системы, API, роли и интеграции.',
      openGraphLocale: 'ru_RU',
    },
    'business-automation': {
      path: '/services/business-automation',
      title: 'Автоматизация бизнес-процессов | AU Studio',
      description: 'Автоматизация заявок, записей, статусов, уведомлений и отчётов в CRM, веб-приложениях и внутренних системах.',
      openGraphLocale: 'ru_RU',
    },
    'ecommerce-development': {
      path: '/services/ecommerce-development',
      title: 'Разработка интернет-магазинов и e-commerce сайтов | AU Studio',
      description: 'Разработка интернет-магазинов и каталогов: структура, карточки товаров, корзина, заказы, интеграции и SEO-основа.',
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
      title: 'Web Application and Web Platform Development | AU Studio',
      description: 'Web application development for businesses: client portals, admin dashboards, internal systems, APIs, roles, and integrations.',
      openGraphLocale: 'en_US',
    },
    'business-automation': {
      path: '/services/business-automation',
      title: 'Business Process Automation Services | AU Studio',
      description: 'Automate leads, bookings, statuses, notifications, and reports with CRM, web applications, and internal systems.',
      openGraphLocale: 'en_US',
    },
    'ecommerce-development': {
      path: '/services/ecommerce-development',
      title: 'E-commerce Website and Online Store Development | AU Studio',
      description: 'E-commerce development for catalogs and online stores: product pages, cart flows, orders, integrations, and SEO foundations.',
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
      title: 'Розробка SaaS-продуктів і платформ | AU Studio',
      description: 'Розробка SaaS-продуктів із акаунтами, ролями, робочими просторами, доступами та основою для масштабування.',
      openGraphLocale: 'uk_UA',
    },
    'website-redesign': {
      path: '/services/website-redesign',
      title: 'Редизайн сайту зі збереженням SEO-основи | AU Studio',
      description: 'Редизайн сайтів: структура, UX/UI, адаптивність, міграція URL, redirects і технічна SEO-перевірка перед запуском.',
      openGraphLocale: 'uk_UA',
    },
    'website-maintenance': {
      path: '/services/website-maintenance',
      title: 'Технічна підтримка та супровід сайтів | AU Studio',
      description: 'Технічна підтримка сайтів після запуску: виправлення, оновлення контенту, форми, інтеграції та наступні покращення.',
      openGraphLocale: 'uk_UA',
    },
    'technical-seo': {
      path: '/services/technical-seo',
      title: 'Технічний SEO-аудит сайту | AU Studio',
      description: 'Технічний SEO-аудит: індексація, robots, sitemap, metadata, canonical, hreflang, structured data та внутрішня структура.',
      openGraphLocale: 'uk_UA',
    },
    'website-optimization': {
      path: '/services/website-optimization',
      title: 'Оптимізація швидкості сайту та Core Web Vitals | AU Studio',
      description: 'Оптимізація швидкості сайту: LCP, INP, CLS, зображення, CSS, JavaScript, шрифти та повторні контрольні заміри.',
      openGraphLocale: 'uk_UA',
    },
  },
  ru: {
    'saas-development': {
      path: '/services/saas-development',
      title: 'Разработка SaaS-продуктов и платформ | AU Studio',
      description: 'Разработка SaaS-продуктов с аккаунтами, ролями, рабочими пространствами, доступами и основой для масштабирования.',
      openGraphLocale: 'ru_RU',
    },
    'website-redesign': {
      path: '/services/website-redesign',
      title: 'Редизайн сайта с сохранением SEO-основы | AU Studio',
      description: 'Редизайн сайтов: структура, UX/UI, адаптивность, миграция URL, redirects и техническая SEO-проверка перед запуском.',
      openGraphLocale: 'ru_RU',
    },
    'website-maintenance': {
      path: '/services/website-maintenance',
      title: 'Техническая поддержка и сопровождение сайтов | AU Studio',
      description: 'Техническая поддержка сайтов после запуска: исправления, обновление контента, формы, интеграции и следующие улучшения.',
      openGraphLocale: 'ru_RU',
    },
    'technical-seo': {
      path: '/services/technical-seo',
      title: 'Технический SEO-аудит сайта | AU Studio',
      description: 'Технический SEO-аудит: индексация, robots, sitemap, metadata, canonical, hreflang, structured data и внутренняя структура.',
      openGraphLocale: 'ru_RU',
    },
    'website-optimization': {
      path: '/services/website-optimization',
      title: 'Оптимизация скорости сайта и Core Web Vitals | AU Studio',
      description: 'Оптимизация скорости сайта: LCP, INP, CLS, изображения, CSS, JavaScript, шрифты и повторные контрольные замеры.',
      openGraphLocale: 'ru_RU',
    },
  },
  en: {
    'saas-development': {
      path: '/services/saas-development',
      title: 'Custom SaaS Development Services | AU Studio',
      description: 'SaaS development with accounts, roles, workspaces, permissions, billing flows, and a foundation for staged growth.',
      openGraphLocale: 'en_US',
    },
    'website-redesign': {
      path: '/services/website-redesign',
      title: 'Website Redesign Services | AU Studio',
      description: 'Website redesign with UX/UI, responsive structure, URL migration, redirects, metadata, and pre-launch checks.',
      openGraphLocale: 'en_US',
    },
    'website-maintenance': {
      path: '/services/website-maintenance',
      title: 'Website Maintenance and Support Services | AU Studio',
      description: 'Website maintenance after launch: issue fixes, content updates, forms, integrations, and planned improvements.',
      openGraphLocale: 'en_US',
    },
    'technical-seo': {
      path: '/services/technical-seo',
      title: 'Technical SEO Audit Services | AU Studio',
      description: 'Technical SEO audit covering indexation, robots, sitemap, metadata, canonical, hreflang, structured data, and internal structure.',
      openGraphLocale: 'en_US',
    },
    'website-optimization': {
      path: '/services/website-optimization',
      title: 'Website Performance Optimization Services | AU Studio',
      description: 'Website performance optimization covering LCP, INP, CLS, images, CSS, JavaScript, fonts, and repeat measurements.',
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
