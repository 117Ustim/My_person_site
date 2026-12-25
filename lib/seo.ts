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
      title: 'Розробка сайтів, CRM і мобільних застосунків | AU Studio',
      description: 'Сайти, CRM-системи та мобільні застосунки для бізнесу в Україні та за кордоном — від структури й дизайну до backend, інтеграцій і запуску.',
      openGraphLocale: 'uk_UA',
    },
    portfolio: {
      path: '/portfolio',
      title: 'Портфоліо сайтів, CRM-систем і застосунків | AU Studio',
      description: 'Портфоліо цифрових продуктів для бізнесу: сайти, CRM-системи, внутрішні кабінети та мобільні застосунки.',
      openGraphLocale: 'uk_UA',
    },
    about: {
      path: '/about',
      title: 'Full-stack розробник: сайти, CRM та застосунки | AU Studio',
      description: 'Full-stack розробник, який створює сайти, CRM-системи та мобільні застосунки від структури й дизайну до backend, інтеграцій і запуску.',
      openGraphLocale: 'uk_UA',
    },
  },
  ru: {
    home: {
      path: '/',
      title: 'Разработка сайтов, CRM и мобильных приложений | AU Studio',
      description: 'Сайты, CRM-системы и мобильные приложения для бизнеса в Украине и за рубежом — от структуры и дизайна до backend, интеграций и запуска.',
      openGraphLocale: 'ru_RU',
    },
    portfolio: {
      path: '/portfolio',
      title: 'Портфолио сайтов, CRM-систем и приложений | AU Studio',
      description: 'Портфолио цифровых продуктов для бизнеса: сайты, CRM-системы, внутренние кабинеты и мобильные приложения.',
      openGraphLocale: 'ru_RU',
    },
    about: {
      path: '/about',
      title: 'Full-stack разработчик: сайты, CRM и приложения | AU Studio',
      description: 'Full-stack разработчик, который создаёт сайты, CRM-системы и мобильные приложения от структуры и дизайна до backend, интеграций и запуска.',
      openGraphLocale: 'ru_RU',
    },
  },
  en: {
    home: {
      path: '/',
      title: 'Website, CRM and Mobile App Development | AU Studio',
      description: 'Website, CRM, and mobile app development for businesses in the US and worldwide — from design and backend to launch.',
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
      title: 'Full-stack Developer: Websites, CRM & Apps | AU Studio',
      description: 'A full-stack developer creating websites, CRM systems, and mobile apps from structure and design to backend, integrations, and launch.',
      openGraphLocale: 'en_US',
    },
  },
}

const serviceSeo: Record<Locale, Record<CoreServiceSlug, SeoPageData>> = {
  uk: {
    'crm-development': {
      path: '/services/crm-development',
      title: 'Розробка CRM-систем на замовлення для бізнесу | AU Studio',
      description: 'Індивідуальна CRM під процеси бізнесу: клієнти, заявки, ролі, фінанси та звітність. Інтеграції із сайтом та сервісами залежать від API й вимог проєкту.',
      openGraphLocale: 'uk_UA',
    },
    'web-development': {
      path: '/services/web-development',
      title: "Розробка сайтів для бізнесу під ключ | AU Studio",
      description: "Лендинги від $100, багатосторінкові сайти від $300 та інтернет-магазини від $500. Індивідуальний дизайн і розробка під задачі бізнесу.",
      openGraphLocale: 'uk_UA',
    },
    'mobile-app-development': {
      path: '/services/mobile-app-development',
      title: 'Розробка мобільних застосунків iOS та Android | AU Studio',
      description: 'Розробка мобільних застосунків для iOS та Android від $300. Індивідуальний дизайн, функції, інтеграції, тестування й підготовка до публікації.',
      openGraphLocale: 'uk_UA',
    },
  },
  ru: {
    'crm-development': {
      path: '/services/crm-development',
      title: 'Разработка CRM-систем на заказ для бизнеса | AU Studio',
      description: 'Индивидуальная CRM под процессы бизнеса: клиенты, заявки, роли, финансы и отчёты. Интеграции с сайтом и сервисами зависят от API и требований проекта.',
      openGraphLocale: 'ru_RU',
    },
    'web-development': {
      path: '/services/web-development',
      title: "Разработка сайтов для бизнеса под ключ | AU Studio",
      description: "Лендинги от $100, многостраничные сайты от $300 и интернет-магазины от $500. Индивидуальный дизайн и разработка под задачи бизнеса.",
      openGraphLocale: 'ru_RU',
    },
    'mobile-app-development': {
      path: '/services/mobile-app-development',
      title: 'Разработка мобильных приложений iOS и Android | AU Studio',
      description: 'Разработка мобильных приложений для iOS и Android от $300. Индивидуальный дизайн, функции, интеграции, тестирование и подготовка к публикации.',
      openGraphLocale: 'ru_RU',
    },
  },
  en: {
    'crm-development': {
      path: '/services/crm-development',
      title: 'Custom CRM Development for Business Workflows | AU Studio',
      description: 'Custom CRM systems for customer records, enquiries, team roles, payments, and reporting. Integrations depend on available APIs and project requirements.',
      openGraphLocale: 'en_US',
    },
    'web-development': {
      path: '/services/web-development',
      title: "Website Development for Business | AU Studio",
      description: "Landing pages from $100, multi-page websites from $300, and online stores from $500. Custom design and development for your business needs.",
      openGraphLocale: 'en_US',
    },
    'mobile-app-development': {
      path: '/services/mobile-app-development',
      title: 'Mobile App Development for iOS & Android | AU Studio',
      description: 'Custom mobile app development for iOS and Android from $300, with product flows, design, integrations, testing, and release preparation.',
      openGraphLocale: 'en_US',
    },
  },
}

const p1ServiceSeo: Record<Locale, Record<P1ServiceSlug, SeoPageData>> = {
  uk: {
    'web-application-development': {
      path: '/services/web-application-development',
      title: 'Розробка вебзастосунків на замовлення | AU Studio',
      description: 'Розробка вебзастосунків на замовлення від $300: особисті кабінети, онлайн-сервіси та бізнес-системи з потрібними функціями й інтеграціями.',
      openGraphLocale: 'uk_UA',
    },
    'business-automation': {
      path: '/services/business-automation',
      title: 'Автоматизація бізнес-процесів для компаній | AU Studio',
      description: 'Автоматизація заявок, замовлень і звітності та обмін даними між сайтом, CRM і сервісами. Починаємо з процесу, що створює найбільше ручної роботи.',
      openGraphLocale: 'uk_UA',
    },
    'ecommerce-development': {
      path: '/services/ecommerce-development',
      title: 'Розробка інтернет-магазину від $500 | AU Studio',
      description: 'Індивідуальна розробка інтернет-магазинів від $500: дизайн, каталог, кошик, оплата, доставка та інтеграції. Обсяг і ціну погоджуємо до початку робіт.',
      openGraphLocale: 'uk_UA',
    },
    'mvp-development': {
      path: '/services/mvp-development',
      title: 'Розробка MVP для перевірки ідеї | AU Studio',
      description: 'Розробка MVP: головний сценарій, робоча перша версія, потрібні інтеграції, тестування й підготовка до запуску. Обсяг узгоджуємо після розбору задачі.',
      openGraphLocale: 'uk_UA',
    },
  },
  ru: {
    'web-application-development': {
      path: '/services/web-application-development',
      title: 'Разработка веб-приложений на заказ | AU Studio',
      description: 'Разработка веб-приложений на заказ от $300: личные кабинеты, онлайн-сервисы и бизнес-системы с нужными функциями и интеграциями.',
      openGraphLocale: 'ru_RU',
    },
    'business-automation': {
      path: '/services/business-automation',
      title: 'Автоматизация бизнес-процессов для компаний | AU Studio',
      description: 'Автоматизация заявок, заказов и отчётов, обмен данными между сайтом, CRM и сервисами. Начинаем с процесса, который создаёт больше всего ручной работы.',
      openGraphLocale: 'ru_RU',
    },
    'ecommerce-development': {
      path: '/services/ecommerce-development',
      title: 'Разработка интернет-магазина от $500 | AU Studio',
      description: 'Индивидуальная разработка интернет-магазинов от $500: дизайн, каталог, корзина, оплата, доставка и интеграции. Объём и стоимость согласуем до начала работ.',
      openGraphLocale: 'ru_RU',
    },
    'mvp-development': {
      path: '/services/mvp-development',
      title: 'Разработка MVP для проверки идеи | AU Studio',
      description: 'Разработка MVP: главный сценарий, рабочая первая версия, нужные интеграции, тестирование и подготовка к запуску. Объём согласуем после разбора задачи.',
      openGraphLocale: 'ru_RU',
    },
  },
  en: {
    'web-application-development': {
      path: '/services/web-application-development',
      title: 'Custom Web Application Development Services | AU Studio',
      description: 'Custom web application development from $300 for client portals, online services, and business systems with tailored features and integrations.',
      openGraphLocale: 'en_US',
    },
    'business-automation': {
      path: '/services/business-automation',
      title: 'Business Process Automation for Companies | AU Studio',
      description: 'Automate enquiries, orders, and reports, and connect data between your website, CRM, and services. Start with a workflow that creates the most manual work.',
      openGraphLocale: 'en_US',
    },
    'ecommerce-development': {
      path: '/services/ecommerce-development',
      title: 'Custom Online Store Development from $500 | AU Studio',
      description: 'Custom online store development from $500 with product catalog, cart, checkout, delivery, and integrations. Scope and cost agreed before work begins.',
      openGraphLocale: 'en_US',
    },
    'mvp-development': {
      path: '/services/mvp-development',
      title: 'MVP Development for Idea Validation | AU Studio',
      description: 'MVP development: define the main flow, build a working first version, test it, and prepare for launch. Agree on the scope after reviewing the task.',
      openGraphLocale: 'en_US',
    },
  },
}

const p2ServiceSeo: Record<Locale, Record<P2ServiceSlug, SeoPageData>> = {
  uk: {
    'saas-development': {
      path: '/services/saas-development',
      title: 'Розробка SaaS-платформ та онлайн-сервісів | AU Studio',
      description: 'Розробка SaaS-продукту під задачі клієнтів і команд: кабінети, ролі, доступ до даних та інтеграції. Склад першої версії й оцінку узгоджуємо після розбору задачі.',
      openGraphLocale: 'uk_UA',
    },
    'website-redesign': {
      path: '/services/website-redesign',
      title: 'Редизайн сайту для бізнесу: дизайн і структура | AU Studio',
      description: 'Оновлення дизайну, структури, мобільної версії та функцій сайту з урахуванням корисного контенту, важливих URL і SEO-ризиків перед запуском.',
      openGraphLocale: 'uk_UA',
    },
    'website-maintenance': {
      path: '/services/website-maintenance',
      title: 'Технічна підтримка сайтів та обслуговування | AU Studio',
      description: 'Виправлення помилок, оновлення контенту й функцій, підтримка форм та інтеграцій. Разові задачі або регулярне обслуговування сайту після оцінки обсягу.',
      openGraphLocale: 'uk_UA',
    },
    'technical-seo': {
      path: '/services/technical-seo',
      title: 'Технічний SEO-аудит сайту: індексація та помилки | AU Studio',
      description: 'З’ясуйте, чому Google не знаходить важливі сторінки. Перевірка індексації, URL, мовних версій і технічних помилок; пріоритети та погоджені виправлення.',
      openGraphLocale: 'uk_UA',
    },
    'website-optimization': {
      path: '/services/website-optimization',
      title: 'Оптимізація швидкості сайту та Core Web Vitals | AU Studio',
      description: 'Знайду причини повільного завантаження й затримок на сайті. Перевірка мобільних сторінок і Core Web Vitals, вимірювання погоджених змін до та після.',
      openGraphLocale: 'uk_UA',
    },
  },
  ru: {
    'saas-development': {
      path: '/services/saas-development',
      title: 'Разработка SaaS-платформ и онлайн-сервисов | AU Studio',
      description: 'Разработка SaaS-продукта для клиентов и команд: кабинеты, роли, доступ к данным и интеграции. Состав первой версии и оценку согласуем после разбора задачи.',
      openGraphLocale: 'ru_RU',
    },
    'website-redesign': {
      path: '/services/website-redesign',
      title: 'Редизайн сайта для бизнеса: дизайн и структура | AU Studio',
      description: 'Обновление дизайна, структуры, мобильной версии и функций сайта с учётом полезного контента, важных URL и SEO-рисков перед запуском.',
      openGraphLocale: 'ru_RU',
    },
    'website-maintenance': {
      path: '/services/website-maintenance',
      title: 'Техническая поддержка сайтов и обслуживание | AU Studio',
      description: 'Исправление ошибок, обновление контента и функций, поддержка форм и интеграций. Разовые задачи или регулярное обслуживание сайта после оценки объёма.',
      openGraphLocale: 'ru_RU',
    },
    'technical-seo': {
      path: '/services/technical-seo',
      title: 'Технический SEO-аудит сайта: индексация и ошибки | AU Studio',
      description: 'Узнайте, почему Google не находит важные страницы. Проверка индексации, URL, языковых версий и технических ошибок; приоритеты и согласованные исправления.',
      openGraphLocale: 'ru_RU',
    },
    'website-optimization': {
      path: '/services/website-optimization',
      title: 'Оптимизация скорости сайта и Core Web Vitals | AU Studio',
      description: 'Найду причины медленной загрузки и задержек на сайте. Проверка мобильных страниц и Core Web Vitals, измерение согласованных изменений до и после.',
      openGraphLocale: 'ru_RU',
    },
  },
  en: {
    'saas-development': {
      path: '/services/saas-development',
      title: 'Custom SaaS Platform and Product Development | AU Studio',
      description: 'Custom SaaS product development for customers and teams, including account areas, roles, data access, and integrations. First-version scope and estimate follow a review of the product.',
      openGraphLocale: 'en_US',
    },
    'website-redesign': {
      path: '/services/website-redesign',
      title: 'Business Website Redesign: Design and UX | AU Studio',
      description: 'Update your website design, structure, mobile experience, and agreed features while considering useful content, important URLs, and SEO before launch.',
      openGraphLocale: 'en_US',
    },
    'website-maintenance': {
      path: '/services/website-maintenance',
      title: 'Website Maintenance and Technical Support | AU Studio',
      description: 'Fix website issues, update content and features, and check forms and integrations. One-off tasks or ongoing support follow a review of the site.',
      openGraphLocale: 'en_US',
    },
    'technical-seo': {
      path: '/services/technical-seo',
      title: 'Technical SEO Audit for Websites | AU Studio',
      description: 'Find why Google may not show important pages. Review indexing, URLs, language versions, and technical issues; agree on priorities and fixes.',
      openGraphLocale: 'en_US',
    },
    'website-optimization': {
      path: '/services/website-optimization',
      title: 'Website Speed Optimization & Core Web Vitals | AU Studio',
      description: 'Find what slows pages, buttons, and forms. Review mobile performance and Core Web Vitals, then measure agreed changes under documented conditions.',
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
