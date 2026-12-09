import { getLocaleTranslator } from '../../lib/i18n-messages'
import type { Locale } from '../../lib/locale-routing'
import type { PortfolioCaseSlug } from '../../lib/portfolio-case-content'
import { createPortfolioProjects, preparePortfolioProjects } from '../../lib/portfolio-projects'
import PortfolioCarousel from '../PortfolioCarousel/PortfolioCarousel'

type PortfolioCaseViewerProps = {
  locale: Locale
  project: PortfolioCaseSlug
}

export default function PortfolioCaseViewer({ locale, project }: PortfolioCaseViewerProps) {
  const { t } = getLocaleTranslator(locale)
  const projects = preparePortfolioProjects(
    createPortfolioProjects(locale, t).filter(item => item.portfolioProject === project),
  )

  if (projects.length === 0) {
    return null
  }

  const projectCategory = projects[0].category ?? 'sites'
  const categoryLabels = {
    sites: t('portfolio.categorySites'),
    crm: t('portfolio.categoryCrm'),
    mobile: t('portfolio.categoryMobile'),
  }

  return (
    <PortfolioCarousel
      projects={projects}
      mediaOnly
      heading={t('portfolio.sectionTitle')}
      actionLabel={t('portfolio.projectCta')}
      previousLabel={t('portfolio.previousProject')}
      nextLabel={t('portfolio.nextProject')}
      selectProjectLabel={t('portfolio.selectProject')}
      scrollHintLabel={t('portfolio.scrollHint')}
      liveSiteLabel={t('portfolio.liveSiteLabel')}
      appStoreLabel={t('portfolio.appStoreLabel')}
      liveSitePlaceholderLabel={t('portfolio.liveSitePlaceholder')}
      liveSiteInactiveLabel={t('portfolio.liveSiteInactive')}
      projectDetailsLabel={t('portfolio.projectDetailsLabel')}
      closeProjectDetailsLabel={t('portfolio.closeProjectDetails')}
      projectDetailsContextLabel={t('portfolio.projectDetailsContext')}
      projectDetailsSolutionLabel={t('portfolio.projectDetailsSolution')}
      projectDetailsResultLabel={t('portfolio.projectDetailsResult')}
      projectDetailsTypeLabel={t('portfolio.projectDetailsType')}
      projectDetailsPlatformLabel={t('portfolio.projectDetailsPlatform')}
      projectDetailsRoleLabel={t('portfolio.projectDetailsRole')}
      projectDetailsRoleValue={t('portfolio.projectDetailsRoleValue')}
      projectDetailsPlatforms={{
        sites: t('portfolio.projectDetailsPlatformWeb'),
        crm: t('portfolio.projectDetailsPlatformWeb'),
        mobile: t('portfolio.projectDetailsPlatformMobile'),
      }}
      projectDetailsFallbacks={{
        sites: {
          solution: t('portfolio.projectDetailsFallbackSitesSolution'),
          result: t('portfolio.projectDetailsFallbackSitesResult'),
        },
        crm: {
          solution: t('portfolio.projectDetailsFallbackCrmSolution'),
          result: t('portfolio.projectDetailsFallbackCrmResult'),
        },
        mobile: {
          solution: t('portfolio.projectDetailsFallbackMobileSolution'),
          result: t('portfolio.projectDetailsFallbackMobileResult'),
        },
      }}
      categoryOptions={[{ id: projectCategory, label: categoryLabels[projectCategory] }]}
    />
  )
}
