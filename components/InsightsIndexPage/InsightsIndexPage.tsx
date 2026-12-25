import Link from 'next/link'
import { localizePath, type Locale } from '../../lib/locale-routing'
import { getInsightContent, insightSlugs } from '../../lib/insight-content'
import styles from './InsightsIndexPage.module.css'

const copy: Record<Locale, { home: string; eyebrow: string; title: string; description: string; read: string }> = {
  uk: {
    home: 'Головна',
    eyebrow: 'ІНСАЙТИ',
    title: 'Практичні матеріали для цифрових продуктів',
    description: 'Гіди про CRM, сайти, вебзастосунки, автоматизацію, технічне SEO та швидкість — із фокусом на рішення, а не на магічні кнопки.',
    read: 'Читати матеріал',
  },
  ru: {
    home: 'Главная',
    eyebrow: 'ИНСАЙТЫ',
    title: 'Практические материалы для цифровых продуктов',
    description: 'Гайды о CRM, сайтах, веб-приложениях, автоматизации, техническом SEO и скорости — с фокусом на решения, а не на магические кнопки.',
    read: 'Читать материал',
  },
  en: {
    home: 'Home',
    eyebrow: 'INSIGHTS',
    title: 'Practical guidance for digital products',
    description: 'Guides on CRM systems, websites, web applications, automation, technical SEO, and performance — focused on decisions rather than magic buttons.',
    read: 'Read the article',
  },
}

export default function InsightsIndexPage({ locale }: { locale: Locale }) {
  const content = copy[locale]
  const homePath = localizePath(locale, '/')

  return (
    <main className={styles.page} lang={locale}>
      <div className={styles.container}>
        <nav className={styles.breadcrumbs} aria-label={content.eyebrow}>
          <Link href={homePath}>{content.home}</Link>
          <span aria-hidden="true">/</span>
          <span>{content.eyebrow}</span>
        </nav>

        <header className={styles.hero}>
          <p className={styles.eyebrow}>{content.eyebrow}</p>
          <h1 className={styles.title}>{content.title}</h1>
          <p className={styles.description}>{content.description}</p>
        </header>

        <div className={styles.grid}>
          {insightSlugs.map((slug, index) => {
            const article = getInsightContent(locale, slug)

            return (
              <article className={styles.card} key={slug}>
                <span className={styles.cardIndex} aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <p className={styles.cardEyebrow}>{article.eyebrow}</p>
                <h2 className={styles.cardTitle}>
                  <Link href={localizePath(locale, article.path)}>{article.title}</Link>
                </h2>
                <p className={styles.cardDescription}>{article.description}</p>
                <Link className={styles.cardLink} href={localizePath(locale, article.path)}>
                  {content.read} <span aria-hidden="true">→</span>
                </Link>
              </article>
            )
          })}
        </div>

      </div>
    </main>
  )
}
