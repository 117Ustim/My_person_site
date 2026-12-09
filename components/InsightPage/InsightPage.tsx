import Link from 'next/link'
import { localizePath } from '../../lib/locale-routing'
import type { InsightContent } from '../../lib/insight-content'
import InsightStructuredData from '../InsightStructuredData/InsightStructuredData'
import ServiceInquiryButton from '../ServiceInquiryButton/ServiceInquiryButton'
import styles from './InsightPage.module.css'

function getRelatedPath(content: InsightContent, path: string) {
  const localePrefix = `/${content.locale}/`

  if (content.locale !== 'uk' && path.startsWith(localePrefix)) return path

  return localizePath(content.locale, path)
}

export default function InsightPage({ content }: { content: InsightContent }) {
  const homePath = localizePath(content.locale, '/')
  const insightsPath = localizePath(content.locale, '/insights')

  return (
    <main className={styles.page} lang={content.locale}>
      <InsightStructuredData content={content} />
      <div className={styles.container}>
        <nav className={styles.breadcrumbs} aria-label={content.breadcrumbSection}>
          <Link href={homePath}>{content.breadcrumbHome}</Link>
          <span aria-hidden="true">/</span>
          <Link href={insightsPath}>{content.breadcrumbSection}</Link>
          <span aria-hidden="true">/</span>
          <span>{content.breadcrumbCurrent}</span>
        </nav>

        <header className={styles.hero}>
          <p className={styles.eyebrow}>{content.eyebrow}</p>
          <h1 className={styles.title}>{content.title}</h1>
          <p className={styles.heroDescription}>{content.description}</p>
        </header>

        <section className={styles.section}>
          <p className={styles.intro}>{content.intro}</p>
        </section>

        {content.sections.map(section => (
          <section className={styles.section} key={section.title}>
            <h2 className={styles.sectionTitle}>{section.title}</h2>
            <div className={styles.copyStack}>
              {section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
            </div>
            {section.bullets?.length ? (
              <ul className={styles.bulletList}>
                {section.bullets.map(bullet => <li key={bullet}>{bullet}</li>)}
              </ul>
            ) : null}
          </section>
        ))}

        <section className={`${styles.section} ${styles.summarySection}`}>
          <h2 className={styles.sectionTitle}>{content.summaryTitle}</h2>
          <ul className={styles.summaryList}>
            {content.summary.map(item => <li key={item}>{item}</li>)}
          </ul>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>{content.relatedLinksTitle}</h2>
          <div className={styles.relatedLinks}>
            {content.relatedLinks.map(link => (
              <Link className={styles.relatedLink} href={getRelatedPath(content, link.path)} key={link.path}>
                {link.label} <span aria-hidden="true">→</span>
              </Link>
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>{content.faqTitle}</h2>
          <div className={styles.faqList}>
            {content.faq.map(item => (
              <details className={styles.faqItem} key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className={`${styles.section} ${styles.ctaSection}`}>
          <div>
            <h2 className={styles.ctaTitle}>{content.ctaTitle}</h2>
            <p className={styles.ctaDescription}>{content.ctaDescription}</p>
          </div>
          <ServiceInquiryButton>{content.ctaAction}</ServiceInquiryButton>
        </section>
      </div>
    </main>
  )
}
