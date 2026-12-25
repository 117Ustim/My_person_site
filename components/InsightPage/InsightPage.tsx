import Image from 'next/image'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { localizePath } from '../../lib/locale-routing'
import type { InsightContent } from '../../lib/insight-content'
import InsightStructuredData from '../InsightStructuredData/InsightStructuredData'
import ServiceInquiryButton from '../ServiceInquiryButton/ServiceInquiryButton'
import InsightDecoration from './InsightDecoration'
import InsightReveal from './InsightReveal'
import styles from './InsightPage.module.css'

function getRelatedPath(content: InsightContent, path: string) {
  const localePrefix = `/${content.locale}/`

  if (content.locale !== 'uk' && path.startsWith(localePrefix)) return path

  return localizePath(content.locale, path)
}

function revealArticleText(children: ReactNode): ReactNode {
  return <InsightReveal>{children}</InsightReveal>
}

function getSectionTitle(title: string) {
  return title.replace(/^\d+\.\s*/, '')
}

function formatSectionNumber(index: number) {
  return String(index + 1).padStart(2, '0')
}

export default function InsightPage({ content }: { content: InsightContent }) {
  const homePath = localizePath(content.locale, '/')
  const insightsPath = localizePath(content.locale, '/insights')
  const articleNavigationLabel = content.locale === 'uk'
    ? 'У статті'
    : content.locale === 'ru'
      ? 'В статье'
      : 'In this article'

  return (
    <main className={styles.page} data-insight-slug={content.slug} lang={content.locale}>
      <InsightStructuredData content={content} />
      <div aria-hidden="true" className={styles.articleWatermark}>
        <Image
          alt=""
          className={styles.articleWatermarkImage}
          fill
          sizes="(max-width: 680px) 0px, (max-width: 1100px) 320px, 500px"
          src="/assets/insight-article-watermark.png"
        />
      </div>
      <div className={styles.container}>
        <nav className={styles.articleNavigation} aria-label={articleNavigationLabel}>
          <InsightDecoration className={styles.articleNavigationDecoration} slug={content.slug} />
          <p className={styles.articleNavigationLabel}>{articleNavigationLabel}</p>
          <ol className={styles.articleNavigationList}>
            {content.sections.map((section, index) => (
              <li key={section.title}>
                <a aria-label={section.title} href={`#insight-section-${index + 1}`}>
                  <span aria-hidden="true" className={styles.articleNavigationNumber}>
                    {formatSectionNumber(index)}
                  </span>
                  <span>{getSectionTitle(section.title)}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <article className={styles.articleLayout}>
          <nav className={styles.breadcrumbs} aria-label={content.breadcrumbSection}>
            <Link href={homePath}>{content.breadcrumbHome}</Link>
            <span aria-hidden="true">/</span>
            <Link href={insightsPath}>{content.breadcrumbSection}</Link>
            <span aria-hidden="true">/</span>
            <span>{content.breadcrumbCurrent}</span>
          </nav>

          <header className={styles.hero}>
            {revealArticleText(
              <>
                <p className={styles.eyebrow}>{content.eyebrow}</p>
                <h1 className={styles.articleTitle}>{content.title}</h1>
                <p className={styles.articleHeroDescription}>{content.description}</p>
              </>,
            )}
          </header>

          <section className={`${styles.section} ${styles.introSection}`}>
            {revealArticleText(
              <div className={styles.articleIntroStack}>
                {content.intro.split('\n\n').map((paragraph, index) => (
                  <p className={styles.articleIntro} key={`${index}-${paragraph}`}>
                    {paragraph}
                  </p>
                ))}
              </div>,
            )}
          </section>

          {content.sections.map((section, index) => (
            <section className={`${styles.section} ${styles.articleSection}`} id={`insight-section-${index + 1}`} key={section.title}>
              {revealArticleText(
                <>
                  <span aria-hidden="true" className={styles.articleSectionNumber}>
                    {formatSectionNumber(index)}
                  </span>
                  <div className={styles.articleSectionContent}>
                    <h2 className={styles.articleSectionTitle}>{getSectionTitle(section.title)}</h2>
                    <div className={styles.copyStack}>
                      {section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
                    </div>
                    {section.bullets?.length ? (
                      <ul className={styles.bulletList}>
                        {section.bullets.map(bullet => <li key={bullet}>{bullet}</li>)}
                      </ul>
                    ) : null}
                    {section.closingParagraphs?.length ? (
                      <div className={styles.copyStack}>
                        {section.closingParagraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
                      </div>
                    ) : null}
                  </div>
                </>,
              )}
            </section>
          ))}

          <section className={`${styles.section} ${styles.summarySection}`}>
            {revealArticleText(
              <div className={styles.articleSummaryContent}>
                <h2 className={styles.sectionLabel}>{content.summaryTitle}</h2>
                <ul className={styles.summaryList}>
                  {content.summary.map((item, index) => {
                    const lead = content.summaryLead?.[index]
                    const remainder = lead ? item.slice(lead.length) : ''

                    return (
                      <li key={item}>
                        <span aria-hidden="true" className={styles.summaryNumber}>
                          {formatSectionNumber(index)}
                        </span>
                        <span>
                          {lead ? (
                            <>
                              <strong className={styles.summaryLead}>{lead}</strong>
                              {remainder}
                            </>
                          ) : item}
                        </span>
                      </li>
                    )
                  })}
                </ul>
              </div>,
            )}
          </section>

          <section className={`${styles.section} ${styles.articleRelatedSection}`}>
            {revealArticleText(
              <>
                <h2 className={styles.sectionLabel}>{content.relatedLinksTitle}</h2>
                <div className={styles.relatedLinks}>
                  {content.relatedLinks.map(link => (
                    <Link className={styles.relatedLink} href={getRelatedPath(content, link.path)} key={link.path}>
                      {link.label} <span aria-hidden="true">→</span>
                    </Link>
                  ))}
                </div>
              </>,
            )}
          </section>

          <section className={`${styles.section} ${styles.articleFaqSection} ${styles.sectionWithoutTopRule}`}>
            {revealArticleText(
              <>
                <h2 className={styles.sectionLabel}>{content.faqTitle}</h2>
                <div className={styles.faqList}>
                  {content.faq.map(item => (
                    <details className={styles.faqItem} key={item.question}>
                      <summary>{item.question}</summary>
                      <p>{item.answer}</p>
                    </details>
                  ))}
                </div>
              </>,
            )}
          </section>

          <section className={`${styles.section} ${styles.ctaSection} ${styles.sectionWithoutTopRule}`}>
            {revealArticleText(
              <div className={styles.articleCtaCopy}>
                <h2 className={styles.ctaTitle}>{content.ctaTitle}</h2>
                <p className={styles.ctaDescription}>{content.ctaDescription}</p>
              </div>,
            )}
            {revealArticleText(
              <div className={styles.articleCtaAction}>
                <ServiceInquiryButton>{content.ctaAction}</ServiceInquiryButton>
              </div>,
            )}
          </section>
        </article>
      </div>
    </main>
  )
}
