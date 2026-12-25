import Image from 'next/image'
import Link from 'next/link'
import { localizePath } from '../../lib/locale-routing'
import type { ServiceContent } from '../../lib/service-content'
import InsightDecoration from '../InsightPage/InsightDecoration'
import ServiceStructuredData from '../ServiceStructuredData/ServiceStructuredData'
import ServiceInquiryButton from '../ServiceInquiryButton/ServiceInquiryButton'
import styles from './ServicePage.module.css'

type ServicePageProps = {
  content: ServiceContent
}

type TableOfContentsItem = {
  id: string
  label: string
}

const sectionIds = {
  intro: 'service-intro',
  benefits: 'service-benefits',
  options: 'service-options',
  problems: 'service-problems',
  capabilities: 'service-capabilities',
  process: 'service-process',
  included: 'service-included',
  technology: 'service-technology',
  architecture: 'service-architecture',
  workflow: 'service-workflow',
  automationRules: 'service-automation-rules',
  platform: 'service-platform',
  mvp: 'service-mvp',
  release: 'service-release',
  reportExample: 'service-report-example',
  performanceMetrics: 'service-performance-metrics',
  comparison: 'service-comparison',
  security: 'service-security',
  integrations: 'service-integrations',
  seo: 'service-seo',
  outcomes: 'service-outcomes',
  growth: 'service-growth',
  cases: 'service-cases',
  developer: 'service-developer',
  investment: 'service-investment',
  faq: 'service-faq',
  afterLaunch: 'service-after-launch',
  finalCta: 'service-final-cta',
} as const

export default function ServicePage({ content }: ServicePageProps) {
  const homePath = localizePath(content.locale, '/')
  const details = content.details
  const isCrmDevelopment = content.slug === 'crm-development'
  const isWebDevelopment = content.slug === 'web-development'
  const isMobileAppDevelopment = content.slug === 'mobile-app-development'
  const isEcommerceDevelopment = content.slug === 'ecommerce-development'
  const isWebApplicationDevelopment = content.slug === 'web-application-development'
  const isBusinessAutomation = content.slug === 'business-automation'
  const isMvpDevelopment = content.slug === 'mvp-development'
  const isSaasDevelopment = content.slug === 'saas-development'
  const isWebsiteRedesign = content.slug === 'website-redesign'
  const isWebsiteMaintenance = content.slug === 'website-maintenance'
  const isTechnicalSeo = content.slug === 'technical-seo'
  const isWebsiteOptimization = content.slug === 'website-optimization'
  const isEditorialService = isCrmDevelopment || isWebDevelopment || isMobileAppDevelopment || isWebApplicationDevelopment || isBusinessAutomation || isEcommerceDevelopment || isMvpDevelopment || isSaasDevelopment || isWebsiteRedesign || isWebsiteMaintenance || isTechnicalSeo || isWebsiteOptimization

  const getTableOfContents = () => {
    const items: TableOfContentsItem[] = []
    const hasBenefits = Boolean(content.benefitsTitle && content.benefits?.length)
    const hasDetails = Boolean(details)
    const hasDetailSection = (title?: string, sectionItems?: readonly unknown[]) => Boolean(title && sectionItems?.length)
    const add = (id: string, label: string | undefined, enabled = true) => {
      if (enabled && label) items.push({ id, label })
    }
    const addIntro = () => add(sectionIds.intro, content.introTitle)
    const addBenefits = () => add(sectionIds.benefits, content.benefitsTitle, hasBenefits)
    const addOptions = () => add(sectionIds.options, details?.optionsTitle, hasDetails)
    const addProblems = () => add(sectionIds.problems, content.problemsTitle)
    const addCapabilities = () => add(sectionIds.capabilities, content.capabilitiesTitle, Boolean(content.capabilities.length))
    const addProcess = () => add(sectionIds.process, content.processTitle)
    const addIncluded = () => add(sectionIds.included, details?.includedTitle, hasDetails)
    const addTechnology = () => add(sectionIds.technology, details?.technologyTitle, hasDetailSection(details?.technologyTitle, details?.technologyParagraphs))
    const addArchitecture = () => add(sectionIds.architecture, details?.architectureTitle, hasDetailSection(details?.architectureTitle, details?.architectureItems))
    const addWorkflow = () => add(sectionIds.workflow, details?.workflowTitle, hasDetailSection(details?.workflowTitle, details?.workflowItems))
    const addAutomationRules = () => add(sectionIds.automationRules, details?.automationRulesTitle, hasDetailSection(details?.automationRulesTitle, details?.automationRulesItems))
    const addPlatform = () => add(sectionIds.platform, details?.platformTitle, hasDetailSection(details?.platformTitle, details?.platformItems))
    const addMvp = () => add(sectionIds.mvp, details?.mvpTitle, hasDetailSection(details?.mvpTitle, details?.mvpParagraphs))
    const addRelease = () => add(sectionIds.release, details?.releaseTitle, hasDetailSection(details?.releaseTitle, details?.releaseItems))
    const addReportExample = () => add(sectionIds.reportExample, details?.reportExampleTitle, hasDetailSection(details?.reportExampleTitle, details?.reportExampleRows))
    const addPerformanceMetrics = () => add(sectionIds.performanceMetrics, details?.performanceMetricsTitle, hasDetailSection(details?.performanceMetricsTitle, details?.performanceMetrics))
    const addComparison = () => add(sectionIds.comparison, details?.comparisonTitle, hasDetailSection(details?.comparisonTitle, details?.comparisonRows))
    const addSecurity = () => add(sectionIds.security, details?.securityTitle, hasDetailSection(details?.securityTitle, details?.securityItems))
    const addIntegrations = () => add(sectionIds.integrations, details?.integrationTitle, hasDetailSection(details?.integrationTitle, details?.integrationItems))
    const addSeo = () => add(sectionIds.seo, details?.seoTitle, Boolean(details?.seoTitle && details.seoParagraphs?.length && details.seoItems?.length))
    const addOutcomes = () => add(sectionIds.outcomes, details?.outcomesTitle, Boolean(details?.outcomesTitle && details.outcomes))
    const addGrowth = () => add(sectionIds.growth, details?.growthTitle, Boolean(details?.growthTitle && details.growthParagraphs?.length))
    const addCases = () => add(sectionIds.cases, content.casesTitle)
    const addDeveloper = () => add(sectionIds.developer, details?.developerTitle, Boolean(details?.developerTitle && details.developerParagraphs?.length))
    const addInvestment = () => add(sectionIds.investment, details?.investmentTitle, hasDetails)
    const addAfterLaunch = () => add(sectionIds.afterLaunch, details?.afterLaunchTitle, hasDetails)
    const addFaq = () => add(sectionIds.faq, content.faqTitle)
    const addFinalCta = () => add(sectionIds.finalCta, content.ctaTitle)

    if (isEcommerceDevelopment) {
      addIntro()
      addBenefits()
      addCases()
      addOptions()
      addProblems()
      addIncluded()
      addIntegrations()
      addSeo()
      addDeveloper()
      addOutcomes()
      addInvestment()
      addProcess()
      addAfterLaunch()
      addFaq()
      addFinalCta()
    } else if (isCrmDevelopment) {
      addIntro()
      addBenefits()
      addCases()
      addOptions()
      addProblems()
      addIncluded()
      addComparison()
      addIntegrations()
      addSecurity()
      addTechnology()
      addDeveloper()
      addInvestment()
      addProcess()
      addAfterLaunch()
      addFaq()
      addFinalCta()
    } else if (isMobileAppDevelopment) {
      addIntro()
      addBenefits()
      addCases()
      addOptions()
      addProblems()
      addIncluded()
      addPlatform()
      addTechnology()
      addDeveloper()
      addMvp()
      addIntegrations()
      addSecurity()
      addRelease()
      addInvestment()
      addProcess()
      addAfterLaunch()
      addFaq()
      addFinalCta()
    } else if (isWebApplicationDevelopment) {
      addIntro()
      addBenefits()
      addCases()
      addOptions()
      addProblems()
      addIncluded()
      addComparison()
      addArchitecture()
      addTechnology()
      addIntegrations()
      addSecurity()
      addGrowth()
      addInvestment()
      addProcess()
      addOutcomes()
      addAfterLaunch()
      addFaq()
      addFinalCta()
    } else if (isBusinessAutomation) {
      addIntro()
      addBenefits()
      addCases()
      addOptions()
      addIncluded()
      addWorkflow()
      addProblems()
      addDeveloper()
      addIntegrations()
      addAutomationRules()
      addOutcomes()
      addRelease()
      addGrowth()
      addInvestment()
      addProcess()
      addAfterLaunch()
      addFaq()
      addFinalCta()
    } else if (isMvpDevelopment) {
      addIntro()
      addProblems()
      addOptions()
      addIncluded()
      addTechnology()
      addDeveloper()
      addCapabilities()
      addOutcomes()
      addInvestment()
      addProcess()
      addAfterLaunch()
      addCases()
      addFaq()
      addFinalCta()
    } else if (isSaasDevelopment) {
      addIntro()
      addProblems()
      addBenefits()
      addOptions()
      addCapabilities()
      addDeveloper()
      addIncluded()
      addArchitecture()
      addSecurity()
      addPlatform()
      addWorkflow()
      addIntegrations()
      addTechnology()
      addOutcomes()
      addGrowth()
      addMvp()
      addCases()
      addRelease()
      addInvestment()
      addProcess()
      addAfterLaunch()
      addFaq()
      addFinalCta()
    } else if (isWebsiteRedesign) {
      addIntro()
      addProblems()
      addBenefits()
      addOptions()
      addCapabilities()
      addIncluded()
      addDeveloper()
      addCases()
      addTechnology()
      addPlatform()
      addSeo()
      addWorkflow()
      addGrowth()
      addSecurity()
      addRelease()
      addOutcomes()
      addInvestment()
      addProcess()
      addAfterLaunch()
      addFaq()
      addFinalCta()
    } else if (isWebsiteMaintenance) {
      addIntro()
      addProblems()
      addBenefits()
      addOptions()
      addCapabilities()
      addIncluded()
      addTechnology()
      addWorkflow()
      addSecurity()
      addSeo()
      addGrowth()
      addDeveloper()
      addCases()
      addOutcomes()
      addInvestment()
      addProcess()
      addAfterLaunch()
      addFaq()
      addFinalCta()
    } else if (isWebsiteOptimization) {
      addIntro()
      addProblems()
      addBenefits()
      addOptions()
      addCapabilities()
      addArchitecture()
      addComparison()
      addIncluded()
      addPlatform()
      addIntegrations()
      addSecurity()
      addDeveloper()
      addWorkflow()
      addRelease()
      addTechnology()
      addPerformanceMetrics()
      addCases()
      addGrowth()
      addSeo()
      addOutcomes()
      addInvestment()
      addProcess()
      addAfterLaunch()
      addFaq()
      addFinalCta()
    } else if (isTechnicalSeo) {
      addIntro()
      addProblems()
      addBenefits()
      addOptions()
      addCapabilities()
      addIncluded()
      addArchitecture()
      addWorkflow()
      addPlatform()
      addSeo()
      addIntegrations()
      addSecurity()
      addDeveloper()
      addTechnology()
      addCases()
      addComparison()
      addRelease()
      addReportExample()
      addOutcomes()
      addInvestment()
      addProcess()
      addAfterLaunch()
      addFaq()
      addFinalCta()
    } else if (isWebDevelopment) {
      addIntro()
      addBenefits()
      addCases()
      addOptions()
      addProblems()
      addIncluded()
      addTechnology()
      addOutcomes()
      addInvestment()
      addProcess()
      addAfterLaunch()
      addFaq()
      addFinalCta()
    } else {
      addIntro()
      addOptions()
      addProblems()
      addCapabilities()
      addProcess()
      addIncluded()
      addTechnology()
      addOutcomes()
      addCases()
      addDeveloper()
      addInvestment()
      addFaq()
      addAfterLaunch()
      addFinalCta()
    }

    return items
  }

  const renderTableOfContents = () => {
    const items = getTableOfContents()
    if (items.length < 2) return null

    const tableOfContentsTitle = content.locale === 'uk'
      ? 'Зміст сторінки'
      : content.locale === 'ru'
        ? 'Содержание страницы'
        : 'On this page'

    return (
      <nav
        className={isEditorialService ? `${styles.tableOfContents} ${styles.webEditorialToc}` : styles.tableOfContents}
        aria-label={tableOfContentsTitle}
      >
        <p className={styles.tableOfContentsTitle}>{tableOfContentsTitle}</p>
        <ol className={styles.tableOfContentsList}>
          {items.map((item, index) => (
            <li className={styles.tableOfContentsItem} key={item.id}>
              <a className={styles.tableOfContentsLink} href={'#' + item.id}>
                <span className={styles.tableOfContentsIndex}>{String(index + 1).padStart(2, '0')}</span>
                <span>{item.label}</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>
    )
  }

  const renderIntro = () => (
    <section className={`${styles.section} ${isEditorialService ? styles.webEditorialIntro : ''}`}>
      <div className={styles.introBlock}>
        <h2 id={sectionIds.intro} className={styles.introTitle}>{content.introTitle}</h2>
        <div className={styles.textStack}>
          {(content.introParagraphs ?? [content.intro]).map(paragraph => (
            <p className={styles.intro} key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  )

  const renderBenefits = () => {
    if (!content.benefits?.length || !content.benefitsTitle) return null

    return (
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 id={sectionIds.benefits} className={styles.sectionTitle}>{content.benefitsTitle}</h2>
        </div>
        <div className={styles.detailGrid}>
          {content.benefits.map(item => (
            <article className={styles.detailCard} key={item.title}>
              <h3 className={styles.detailTitle}>{item.title}</h3>
              <p className={styles.detailDescription}>{item.description}</p>
            </article>
          ))}
        </div>
      </section>
    )
  }

  const renderOptions = () => {
    if (!details) return null

    return (
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 id={sectionIds.options} className={styles.sectionTitle}>{details.optionsTitle}</h2>
          <p className={styles.sectionDescription}>{details.optionsDescription}</p>
        </div>
        <div className={styles.detailGrid}>
          {details.options.map(item => (
            <article className={styles.detailCard} key={item.title}>
              <h3 className={styles.detailTitle}>{item.title}</h3>
              <p className={styles.detailDescription}>{item.description}</p>
              {item.link ? (
                <Link className={styles.detailLink} href={localizePath(content.locale, item.link.path)}>
                  {item.link.label} →
                </Link>
              ) : null}
            </article>
          ))}
        </div>
      </section>
    )
  }

  const renderProblems = () => (
    <section className={styles.section}>
      <div className={styles.sectionHeader}>
        <h2 id={sectionIds.problems} className={styles.sectionTitle}>{content.problemsTitle}</h2>
      </div>
      <div className={styles.problemGrid}>
        {content.problems.map(problem => (
          <article className={styles.problem} key={problem.title}>
            <h3 className={styles.problemTitle}>{problem.title}</h3>
            <p className={styles.problemDescription}>{problem.description}</p>
          </article>
        ))}
      </div>
    </section>
  )

  const renderCapabilities = () => (
    <section className={styles.section}>
      <div className={styles.sectionHeader}>
        <h2 id={sectionIds.capabilities} className={styles.sectionTitle}>{content.capabilitiesTitle}</h2>
      </div>
      <ul className={styles.capabilityGrid}>
        {content.capabilities.map(capability => (
          <li className={styles.capability} key={capability}>{capability}</li>
        ))}
      </ul>
    </section>
  )

  const renderProcess = () => (
    <section className={styles.section}>
      <div className={styles.sectionHeader}>
        <h2 id={sectionIds.process} className={styles.sectionTitle}>{content.processTitle}</h2>
      </div>
      <ol className={styles.processList}>
        {content.process.map((step, index) => (
          <li className={styles.processItem} key={step.title}>
            <h3 className={styles.processTitle}>{`${String(index + 1).padStart(2, '0')} / ${step.title}`}</h3>
            <p className={styles.processDescription}>{step.description}</p>
          </li>
        ))}
      </ol>
    </section>
  )

  const renderIncluded = () => {
    if (!details) return null

    return (
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 id={sectionIds.included} className={styles.sectionTitle}>{details.includedTitle}</h2>
          {details.includedDescription ? <p className={styles.sectionDescription}>{details.includedDescription}</p> : null}
        </div>
        <div className={styles.detailGrid}>
          {details.included.map(item => (
            <article className={styles.detailCard} key={item.title}>
              <h3 className={styles.detailTitle}>{item.title}</h3>
              <p className={styles.detailDescription}>{item.description}</p>
            </article>
          ))}
        </div>
      </section>
    )
  }

  const renderTechnology = () => {
    if (!details?.technologyTitle || !details.technologyParagraphs) return null

    return (
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 id={sectionIds.technology} className={styles.sectionTitle}>{details.technologyTitle}</h2>
        </div>
        <div className={styles.textStack}>
          {details.technologyParagraphs.map(paragraph => (
            <p className={styles.longCopy} key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>
    )
  }

  const renderArchitecture = () => {
    if (!details?.architectureTitle || !details.architectureItems?.length) return null

    return (
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 id={sectionIds.architecture} className={styles.sectionTitle}>{details.architectureTitle}</h2>
          {details.architectureDescription ? <p className={styles.sectionDescription}>{details.architectureDescription}</p> : null}
        </div>
        <div className={styles.detailGrid}>
          {details.architectureItems.map(item => (
            <article className={styles.detailCard} key={item.title}>
              <h3 className={styles.detailTitle}>{item.title}</h3>
              <p className={styles.detailDescription}>{item.description}</p>
            </article>
          ))}
        </div>
      </section>
    )
  }

  const renderWorkflow = () => {
    if (!details?.workflowTitle || !details.workflowItems?.length) return null

    return (
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 id={sectionIds.workflow} className={styles.sectionTitle}>{details.workflowTitle}</h2>
          {details.workflowDescription ? <p className={styles.sectionDescription}>{details.workflowDescription}</p> : null}
        </div>
        <div className={styles.detailGrid}>
          {details.workflowItems.map(item => (
            <article className={styles.detailCard} key={item.title}>
              <h3 className={styles.detailTitle}>{item.title}</h3>
              <p className={styles.detailDescription}>{item.description}</p>
            </article>
          ))}
        </div>
      </section>
    )
  }

  const renderAutomationRules = () => {
    if (!details?.automationRulesTitle || !details.automationRulesItems?.length) return null

    return (
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 id={sectionIds.automationRules} className={styles.sectionTitle}>{details.automationRulesTitle}</h2>
          {details.automationRulesDescription ? <p className={styles.sectionDescription}>{details.automationRulesDescription}</p> : null}
        </div>
        <div className={styles.detailGrid}>
          {details.automationRulesItems.map(item => (
            <article className={styles.detailCard} key={item.title}>
              <h3 className={styles.detailTitle}>{item.title}</h3>
              <p className={styles.detailDescription}>{item.description}</p>
            </article>
          ))}
        </div>
      </section>
    )
  }

  const renderPlatform = () => {
    if (!details?.platformTitle || !details.platformItems?.length) return null

    return (
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 id={sectionIds.platform} className={styles.sectionTitle}>{details.platformTitle}</h2>
          {details.platformDescription ? <p className={styles.sectionDescription}>{details.platformDescription}</p> : null}
        </div>
        <div className={styles.detailGrid}>
          {details.platformItems.map(item => (
            <article className={styles.detailCard} key={item.title}>
              <h3 className={styles.detailTitle}>{item.title}</h3>
              <p className={styles.detailDescription}>{item.description}</p>
            </article>
          ))}
        </div>
      </section>
    )
  }

  const renderMvp = () => {
    if (!details?.mvpTitle || !details.mvpParagraphs?.length) return null

    return (
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 id={sectionIds.mvp} className={styles.sectionTitle}>{details.mvpTitle}</h2>
        </div>
        <div className={styles.textStack}>
          {details.mvpParagraphs.map(paragraph => (
            <p className={styles.longCopy} key={paragraph}>{paragraph}</p>
          ))}
        </div>
        {details.mvpLink ? (
          <div className={styles.relatedLinks}>
            <Link className={styles.relatedLink} href={localizePath(content.locale, details.mvpLink.path)}>
              {details.mvpLink.label} →
            </Link>
          </div>
        ) : null}
      </section>
    )
  }

  const renderRelease = () => {
    if (!details?.releaseTitle || !details.releaseItems?.length) return null

    return (
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 id={sectionIds.release} className={styles.sectionTitle}>{details.releaseTitle}</h2>
          {details.releaseDescription ? <p className={styles.sectionDescription}>{details.releaseDescription}</p> : null}
        </div>
        <div className={styles.detailGrid}>
          {details.releaseItems.map(item => (
            <article className={styles.detailCard} key={item.title}>
              <h3 className={styles.detailTitle}>{item.title}</h3>
              <p className={styles.detailDescription}>{item.description}</p>
            </article>
          ))}
        </div>
      </section>
    )
  }

  const renderReportExample = () => {
    if (!details?.reportExampleTitle || !details.reportExampleRows?.length) return null

    return (
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 id={sectionIds.reportExample} className={styles.sectionTitle}>{details.reportExampleTitle}</h2>
          {details.reportExampleDescription ? <p className={styles.sectionDescription}>{details.reportExampleDescription}</p> : null}
        </div>
        <div className={styles.comparisonTableWrapper}>
          <table className={styles.comparisonTable}>
            <thead>
              <tr>
                <th scope="col">{content.locale === 'uk' ? 'Проблема' : content.locale === 'ru' ? 'Проблема' : 'Problem'}</th>
                <th scope="col">{content.locale === 'uk' ? 'Пріоритет' : content.locale === 'ru' ? 'Приоритет' : 'Priority'}</th>
                <th scope="col">{content.locale === 'uk' ? 'Рекомендація' : content.locale === 'ru' ? 'Рекомендация' : 'Recommendation'}</th>
              </tr>
            </thead>
            <tbody>
              {details.reportExampleRows.map(row => (
                <tr key={row.problem}>
                  <th scope="row">{row.problem}</th>
                  <td>{row.priority}</td>
                  <td>{row.recommendation}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    )
  }

  const renderPerformanceMetrics = () => {
    if (!details?.performanceMetricsTitle || !details.performanceMetrics?.length) return null

    const labels = content.locale === 'uk'
      ? { metric: 'Показник', page: 'Сторінка', profile: 'Профіль', tool: 'Інструмент', environment: 'Середовище', runs: 'Запуски', dataType: 'Тип даних', result: 'Результат', notes: 'Примітка' }
      : content.locale === 'ru'
        ? { metric: 'Показатель', page: 'Страница', profile: 'Профиль', tool: 'Инструмент', environment: 'Среда', runs: 'Запуски', dataType: 'Тип данных', result: 'Результат', notes: 'Примечание' }
        : { metric: 'Metric', page: 'Page', profile: 'Profile', tool: 'Tool', environment: 'Environment', runs: 'Runs', dataType: 'Data type', result: 'Result', notes: 'Note' }

    return (
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 id={sectionIds.performanceMetrics} className={styles.sectionTitle}>{details.performanceMetricsTitle}</h2>
          {details.performanceMetricsDescription ? <p className={styles.sectionDescription}>{details.performanceMetricsDescription}</p> : null}
        </div>
        <div className={[styles.comparisonTableWrapper, styles.performanceMetricsWrapper].join(' ')}>
          <table className={styles.comparisonTable}>
            <thead>
              <tr>
                <th scope="col">{labels.metric}</th>
                <th scope="col">{labels.page}</th>
                <th scope="col">{labels.profile}</th>
                <th scope="col">{labels.tool}</th>
                <th scope="col">{labels.environment}</th>
                <th scope="col">{labels.runs}</th>
                <th scope="col">{labels.dataType}</th>
                <th scope="col">{labels.result}</th>
                <th scope="col">{labels.notes}</th>
              </tr>
            </thead>
            <tbody>
              {details.performanceMetrics.map(row => (
                <tr key={`${row.metric}-${row.profile}`}>
                  <th scope="row">{row.metric}</th>
                  <td>{row.page}</td>
                  <td>{row.profile}</td>
                  <td>{row.tool}</td>
                  <td>{row.environment}</td>
                  <td>{row.runs}</td>
                  <td>{row.dataType}</td>
                  <td>{row.result}</td>
                  <td>{row.notes ?? '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    )
  }

  const renderComparison = () => {
    if (!details?.comparisonTitle || !details.comparisonRows?.length) return null

    return (
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 id={sectionIds.comparison} className={styles.sectionTitle}>{details.comparisonTitle}</h2>
        </div>
        {details.comparisonParagraphs?.length ? (
          <div className={styles.textStack}>
            {details.comparisonParagraphs.map(paragraph => (
              <p className={styles.longCopy} key={paragraph}>{paragraph}</p>
            ))}
          </div>
        ) : null}
        <div className={styles.comparisonTableWrapper}>
          <table className={styles.comparisonTable}>
            <thead>
              <tr>
                <th scope="col">{details.comparisonColumnLabels?.criterion ?? (content.locale === 'uk' ? 'Критерій' : content.locale === 'ru' ? 'Критерий' : 'Criterion')}</th>
                <th scope="col">{details.comparisonColumnLabels?.ready ?? (content.locale === 'uk' ? 'Готова CRM' : content.locale === 'ru' ? 'Готовая CRM' : 'Off-the-shelf CRM')}</th>
                <th scope="col">{details.comparisonColumnLabels?.custom ?? (content.locale === 'uk' ? 'Індивідуальна CRM' : content.locale === 'ru' ? 'Индивидуальная CRM' : 'Custom CRM')}</th>
              </tr>
            </thead>
            <tbody>
              {details.comparisonRows.map(row => (
                <tr key={row.criterion}>
                  <th scope="row">{row.criterion}</th>
                  <td>{row.ready}</td>
                  <td>{row.custom}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    )
  }

  const renderSecurity = () => {
    if (!details?.securityTitle || !details.securityItems?.length) return null

    return (
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 id={sectionIds.security} className={styles.sectionTitle}>{details.securityTitle}</h2>
        </div>
        {details.securityParagraphs?.length ? (
          <div className={styles.textStack}>
            {details.securityParagraphs.map(paragraph => (
              <p className={styles.longCopy} key={paragraph}>{paragraph}</p>
            ))}
          </div>
        ) : null}
        <div className={styles.detailGrid}>
          {details.securityItems.map(item => (
            <article className={styles.detailCard} key={item.title}>
              <h3 className={styles.detailTitle}>{item.title}</h3>
              <p className={styles.detailDescription}>{item.description}</p>
            </article>
          ))}
        </div>
      </section>
    )
  }

  const renderIntegrations = () => {
    if (!details?.integrationTitle || !details.integrationItems?.length) return null

    return (
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 id={sectionIds.integrations} className={styles.sectionTitle}>{details.integrationTitle}</h2>
          {details.integrationDescription ? <p className={styles.sectionDescription}>{details.integrationDescription}</p> : null}
        </div>
        <div className={styles.detailGrid}>
          {details.integrationItems.map(item => (
            <article className={styles.detailCard} key={item.title}>
              <h3 className={styles.detailTitle}>{item.title}</h3>
              <p className={styles.detailDescription}>{item.description}</p>
              {item.link ? (
                <Link className={styles.detailLink} href={localizePath(content.locale, item.link.path)}>
                  {item.link.label} →
                </Link>
              ) : null}
            </article>
          ))}
        </div>
      </section>
    )
  }

  const renderSeo = () => {
    if (!details?.seoTitle || !details.seoParagraphs?.length || !details.seoItems?.length) return null

    return (
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 id={sectionIds.seo} className={styles.sectionTitle}>{details.seoTitle}</h2>
        </div>
        <div className={styles.textStack}>
          {details.seoParagraphs.map(paragraph => (
            <p className={styles.longCopy} key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <div className={styles.detailGrid}>
          {details.seoItems.map(item => (
            <article className={styles.detailCard} key={item.title}>
              <h3 className={styles.detailTitle}>{item.title}</h3>
              <p className={styles.detailDescription}>{item.description}</p>
              {item.link ? (
                <Link className={styles.detailLink} href={localizePath(content.locale, item.link.path)}>
                  {item.link.label} →
                </Link>
              ) : null}
            </article>
          ))}
        </div>
      </section>
    )
  }

  const renderOutcomes = () => {
    if (!details?.outcomesTitle || !details.outcomes) return null

    return (
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 id={sectionIds.outcomes} className={styles.sectionTitle}>{details.outcomesTitle}</h2>
          {details.outcomesDescription ? <p className={styles.sectionDescription}>{details.outcomesDescription}</p> : null}
        </div>
        <div className={styles.detailGrid}>
          {details.outcomes.map(item => (
            <article className={styles.detailCard} key={item.title}>
              <h3 className={styles.detailTitle}>{item.title}</h3>
              <p className={styles.detailDescription}>{item.description}</p>
            </article>
          ))}
        </div>
      </section>
    )
  }

  const renderGrowth = () => {
    if (!details?.growthTitle || !details.growthParagraphs?.length) return null

    return (
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 id={sectionIds.growth} className={styles.sectionTitle}>{details.growthTitle}</h2>
        </div>
        <div className={styles.textStack}>
          {details.growthParagraphs.map(paragraph => (
            <p className={styles.longCopy} key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>
    )
  }

  const renderCases = () => (
    <section className={styles.section}>
      <div className={styles.sectionHeader}>
        <h2 id={sectionIds.cases} className={styles.sectionTitle}>{content.casesTitle}</h2>
        <p className={styles.sectionDescription}>{content.casesDescription}</p>
      </div>
      <div className={styles.caseGrid}>
        {content.cases.map(project => (
          <article className={styles.case} key={project.project}>
            <h3 className={styles.caseTitle}>{project.title}</h3>
            <p className={styles.caseDescription}>{project.description}</p>
            <Link
              className={styles.caseLink}
              href={localizePath(content.locale, `/portfolio/${project.project}`)}
            >
              {content.locale === 'uk' ? 'Відкрити кейс →' : content.locale === 'ru' ? 'Открыть кейс →' : 'Open case →'}
            </Link>
          </article>
        ))}
      </div>
    </section>
  )

  const renderDeveloper = () => {
    if (!details?.developerTitle || !details.developerParagraphs) return null

    return (
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 id={sectionIds.developer} className={styles.sectionTitle}>{details.developerTitle}</h2>
        </div>
        <div className={styles.textStack}>
          {details.developerParagraphs.map(paragraph => (
            <p className={styles.longCopy} key={paragraph}>{paragraph}</p>
          ))}
        </div>
        {details.relatedLinks?.length ? (
          <div className={styles.relatedLinks}>
            {details.relatedLinksTitle ? <h3 className={styles.relatedLinksTitle}>{details.relatedLinksTitle}</h3> : null}
            {details.relatedLinksDescription ? <p className={styles.relatedLinksDescription}>{details.relatedLinksDescription}</p> : null}
            <div className={styles.relatedLinkList}>
              {details.relatedLinks.map(link => (
                <Link className={styles.relatedLink} href={localizePath(content.locale, link.path)} key={link.path}>
                  {link.label} →
                </Link>
              ))}
            </div>
          </div>
        ) : null}
      </section>
    )
  }

  const renderInvestment = () => {
    if (!details) return null

    return (
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 id={sectionIds.investment} className={styles.sectionTitle}>{details.investmentTitle}</h2>
        </div>
        <div className={styles.textStack}>
          {details.investment.map(paragraph => <p className={styles.longCopy} key={paragraph}>{paragraph}</p>)}
        </div>
        {details.investmentFactors?.length ? (
          <div className={styles.investmentFactors}>
            {details.investmentFactorsTitle ? <p className={styles.investmentFactorsTitle}>{details.investmentFactorsTitle}</p> : null}
            <ul className={styles.investmentList}>
              {details.investmentFactors.map(factor => <li key={factor}>{factor}</li>)}
            </ul>
          </div>
        ) : null}
        {details.investmentLink || content.investmentCtaAction ? (
          <div className={styles.investmentActions}>
            {details.investmentLink ? (
              <Link className={styles.relatedLink} href={localizePath(content.locale, details.investmentLink.path)}>
                {details.investmentLink.label} →
              </Link>
            ) : null}
            {content.investmentCtaAction ? <ServiceInquiryButton>{content.investmentCtaAction}</ServiceInquiryButton> : null}
          </div>
        ) : null}
      </section>
    )
  }

  const renderFaq = () => (
    <section className={styles.section}>
      <div className={styles.sectionHeader}>
        <h2 id={sectionIds.faq} className={styles.sectionTitle}>{content.faqTitle}</h2>
      </div>
      <div className={styles.faqList}>
        {content.faq.map(item => (
          <details className={styles.faqItem} key={item.question}>
            <summary className={styles.faqQuestion}>{item.question}</summary>
            <p className={styles.faqAnswer}>{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  )

  const renderAfterLaunch = () => {
    if (!details) return null

    return (
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 id={sectionIds.afterLaunch} className={styles.sectionTitle}>{details.afterLaunchTitle}</h2>
        </div>
        <div className={styles.textStack}>
          {details.afterLaunch.map(paragraph => <p className={styles.longCopy} key={paragraph}>{paragraph}</p>)}
        </div>
      </section>
    )
  }

  const renderFinalCta = () => (
    <section className={`${styles.section} ${styles.ctaSection}`}>
      <h2 id={sectionIds.finalCta} className={styles.ctaTitle}>{content.ctaTitle}</h2>
      <div>
        <p className={styles.ctaCopy}>{content.ctaDescription}</p>
        <ServiceInquiryButton>{content.ctaAction}</ServiceInquiryButton>
      </div>
    </section>
  )

  return (
    <main
      className={isEditorialService ? `${styles.page} ${styles.webEditorialPage}` : styles.page}
      data-service-slug={content.slug}
      lang={content.locale}
    >
      <ServiceStructuredData content={content} />
      {isEditorialService ? (
        <div aria-hidden="true" className={styles.webEditorialWatermark}>
          <Image
            alt=""
            className={styles.webEditorialWatermarkImage}
            fill
            sizes="(max-width: 760px) 0px, (max-width: 1100px) 320px, 500px"
            src="/assets/insight-article-watermark.png"
          />
        </div>
      ) : null}
      <div className={isEditorialService ? `${styles.container} ${styles.webEditorialContainer}` : styles.container}>
        {isEditorialService ? (
          <aside className={styles.webEditorialSidebar}>
            <InsightDecoration
              className={styles.webEditorialDecoration}
              slug={isWebsiteOptimization ? 'website-speed' : isTechnicalSeo ? 'technical-seo' : isCrmDevelopment ? 'custom-crm-guide' : isMobileAppDevelopment ? 'mobile-app-development-cost' : isWebApplicationDevelopment ? 'web-application-development-cost' : isBusinessAutomation ? 'business-automation-guide' : isEcommerceDevelopment ? 'ecommerce-development' : isMvpDevelopment ? 'mvp-development' : isSaasDevelopment ? 'saas-development' : isWebsiteRedesign ? 'website-redesign' : isWebsiteMaintenance ? 'website-maintenance' : 'website-development-cost'}
            />
            {renderTableOfContents()}
          </aside>
        ) : null}
        <article className={isEditorialService ? styles.webEditorialArticle : undefined}>
        <nav className={styles.breadcrumbs} aria-label={content.breadcrumbCurrent}>
          <Link href={homePath}>{content.breadcrumbHome}</Link>
          <span aria-hidden="true">/</span>
          <span>{content.breadcrumbCurrent}</span>
        </nav>

        <section className={isEditorialService ? `${styles.hero} ${styles.webEditorialHero}` : styles.hero}>
          <p className={styles.eyebrow}>{content.eyebrow}</p>
          <h1 className={styles.title}>{content.title}</h1>
          <p className={styles.heroDescription}>{content.description}</p>
          <ServiceInquiryButton>{content.heroCtaAction ?? content.ctaAction}</ServiceInquiryButton>
        </section>

        {isEditorialService ? (
          <details className={styles.webEditorialMobileToc}>
            <summary>
              {content.locale === 'uk' ? 'Зміст сторінки' : content.locale === 'ru' ? 'Содержание страницы' : 'On this page'}
            </summary>
            {renderTableOfContents()}
          </details>
        ) : null}

        {!isEditorialService ? renderTableOfContents() : null}

        {isEcommerceDevelopment ? (
          <>
            {renderIntro()}
            {renderBenefits()}
            {renderCases()}
            {renderOptions()}
            {renderProblems()}
            {renderIncluded()}
            {renderIntegrations()}
            {renderSeo()}
            {renderDeveloper()}
            {renderOutcomes()}
            {renderInvestment()}
            {renderProcess()}
            {renderAfterLaunch()}
            {renderFaq()}
            {renderFinalCta()}
          </>
        ) : isCrmDevelopment ? (
          <>
            {renderIntro()}
            {renderBenefits()}
            {renderCases()}
            {renderOptions()}
            {renderProblems()}
            {renderIncluded()}
            {renderComparison()}
            {renderIntegrations()}
            {renderSecurity()}
            {renderTechnology()}
            {renderDeveloper()}
            {renderInvestment()}
            {renderProcess()}
            {renderAfterLaunch()}
            {renderFaq()}
            {renderFinalCta()}
          </>
        ) : isMobileAppDevelopment ? (
          <>
            {renderIntro()}
            {renderBenefits()}
            {renderCases()}
            {renderOptions()}
            {renderProblems()}
            {renderIncluded()}
            {renderPlatform()}
            {renderTechnology()}
            {renderDeveloper()}
            {renderMvp()}
            {renderIntegrations()}
            {renderSecurity()}
            {renderRelease()}
            {renderInvestment()}
            {renderProcess()}
            {renderAfterLaunch()}
            {renderFaq()}
            {renderFinalCta()}
          </>
        ) : isWebApplicationDevelopment ? (
          <>
            {renderIntro()}
            {renderBenefits()}
            {renderCases()}
            {renderOptions()}
            {renderProblems()}
            {renderIncluded()}
            {renderComparison()}
            {renderArchitecture()}
            {renderTechnology()}
            {renderIntegrations()}
            {renderSecurity()}
            {renderGrowth()}
            {renderInvestment()}
            {renderProcess()}
            {renderOutcomes()}
            {renderAfterLaunch()}
            {renderFaq()}
            {renderFinalCta()}
          </>
        ) : isBusinessAutomation ? (
          <>
            {renderIntro()}
            {renderBenefits()}
            {renderCases()}
            {renderOptions()}
            {renderIncluded()}
            {renderWorkflow()}
            {renderProblems()}
            {renderDeveloper()}
            {renderIntegrations()}
            {renderAutomationRules()}
            {renderOutcomes()}
            {renderRelease()}
            {renderGrowth()}
            {renderInvestment()}
            {renderProcess()}
            {renderAfterLaunch()}
            {renderFaq()}
            {renderFinalCta()}
          </>
        ) : isMvpDevelopment ? (
          <>
            {renderIntro()}
            {renderProblems()}
            {renderOptions()}
            {renderIncluded()}
            {renderTechnology()}
            {renderDeveloper()}
            {renderCapabilities()}
            {renderOutcomes()}
            {renderInvestment()}
            {renderProcess()}
            {renderAfterLaunch()}
            {renderCases()}
            {renderFaq()}
            {renderFinalCta()}
          </>
        ) : isSaasDevelopment ? (
          <>
            {renderIntro()}
            {renderProblems()}
            {renderBenefits()}
            {renderOptions()}
            {renderCapabilities()}
            {renderDeveloper()}
            {renderIncluded()}
            {renderArchitecture()}
            {renderSecurity()}
            {renderPlatform()}
            {renderWorkflow()}
            {renderIntegrations()}
            {renderTechnology()}
            {renderOutcomes()}
            {renderGrowth()}
            {renderMvp()}
            {renderCases()}
            {renderRelease()}
            {renderInvestment()}
            {renderProcess()}
            {renderAfterLaunch()}
            {renderFaq()}
            {renderFinalCta()}
          </>
        ) : isWebsiteRedesign ? (
          <>
            {renderIntro()}
            {renderProblems()}
            {renderBenefits()}
            {renderOptions()}
            {renderCapabilities()}
            {renderIncluded()}
            {renderDeveloper()}
            {renderCases()}
            {renderTechnology()}
            {renderPlatform()}
            {renderSeo()}
            {renderWorkflow()}
            {renderGrowth()}
            {renderSecurity()}
            {renderRelease()}
            {renderOutcomes()}
            {renderInvestment()}
            {renderProcess()}
            {renderAfterLaunch()}
            {renderFaq()}
            {renderFinalCta()}
          </>
        ) : isWebsiteMaintenance ? (
          <>
            {renderIntro()}
            {renderProblems()}
            {renderBenefits()}
            {renderOptions()}
            {renderCapabilities()}
            {renderIncluded()}
            {renderTechnology()}
            {renderWorkflow()}
            {renderSecurity()}
            {renderSeo()}
            {renderGrowth()}
            {renderDeveloper()}
            {renderCases()}
            {renderOutcomes()}
            {renderInvestment()}
            {renderProcess()}
            {renderAfterLaunch()}
            {renderFaq()}
            {renderFinalCta()}
          </>
        ) : isWebsiteOptimization ? (
          <>
            {renderIntro()}
            {renderProblems()}
            {renderBenefits()}
            {renderOptions()}
            {renderCapabilities()}
            {renderArchitecture()}
            {renderComparison()}
            {renderIncluded()}
            {renderPlatform()}
            {renderIntegrations()}
            {renderSecurity()}
            {renderDeveloper()}
            {renderWorkflow()}
            {renderRelease()}
            {renderTechnology()}
            {renderPerformanceMetrics()}
            {renderCases()}
            {renderGrowth()}
            {renderSeo()}
            {renderOutcomes()}
            {renderInvestment()}
            {renderProcess()}
            {renderAfterLaunch()}
            {renderFaq()}
            {renderFinalCta()}
          </>
        ) : isTechnicalSeo ? (
          <>
            {renderIntro()}
            {renderProblems()}
            {renderBenefits()}
            {renderOptions()}
            {renderCapabilities()}
            {renderIncluded()}
            {renderArchitecture()}
            {renderWorkflow()}
            {renderPlatform()}
            {renderSeo()}
            {renderIntegrations()}
            {renderSecurity()}
            {renderDeveloper()}
            {renderTechnology()}
            {renderCases()}
            {renderComparison()}
            {renderRelease()}
            {renderReportExample()}
            {renderOutcomes()}
            {renderInvestment()}
            {renderProcess()}
            {renderAfterLaunch()}
            {renderFaq()}
            {renderFinalCta()}
          </>
        ) : isWebDevelopment ? (
          <>
            {renderIntro()}
            <div className={styles.inlineCta}>
              <ServiceInquiryButton>{content.heroCtaAction ?? content.ctaAction}</ServiceInquiryButton>
            </div>
            {renderBenefits()}
            {renderCases()}
            {renderOptions()}
            {renderProblems()}
            {renderIncluded()}
            {renderTechnology()}
            {renderOutcomes()}
            {renderInvestment()}
            {renderProcess()}
            {renderAfterLaunch()}
            {renderFaq()}
            {renderFinalCta()}
          </>
        ) : (
          <>
            {renderIntro()}
            {renderOptions()}
            {renderProblems()}
            {renderCapabilities()}
            {renderProcess()}
            {renderIncluded()}
            {renderTechnology()}
            {renderOutcomes()}
            {renderCases()}
            {renderDeveloper()}
            {renderInvestment()}
            {renderFaq()}
            {renderAfterLaunch()}
            {renderFinalCta()}
          </>
        )}
        </article>
      </div>
    </main>
  )
}
