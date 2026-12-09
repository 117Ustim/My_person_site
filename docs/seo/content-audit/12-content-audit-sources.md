# Источники и методика аудита

Дата анализа: 2026-12-09.

## Исходные документы

- `/Users/ustim/Downloads/СЕО/SEO_Semantic_Core.xlsx` — листы Readme и Keywords.
- `/Users/ustim/Downloads/СЕО/SEO_Page_Map.xlsx` — листы Readme, Services, Portfolio, Insights.
- `docs/seo/keyword-coverage-report.csv` — 296 строк покрытия.
- `docs/seo/keyword-implementation-report.md`.
- `docs/seo/keyword-cannibalization-report.md`.
- `docs/seo/off-page-seo-strategy.md`.
- `docs/seo/final-release-audit.md`.
- `/Users/ustim/Downloads/СЕО/SEO_Strategy.md`.
- `/Users/ustim/Downloads/СЕО/SEO_Codex_Prompt.md`.
- `docs/seo/industry-seo-opportunities.md` как дополнительный контекст конкурентов/отраслей.

## Извлечение

1. Выполнена локальная production-сборка `npm run build`.
2. Список страниц взят из `.next/server/app/sitemap.xml.body`.
3. Тексты извлечены из 126 статических server-rendered HTML-файлов `.next/server/app/**/*.html`, а не из исходных словарей.
4. Извлечены Title, Description, H1-H3, основной текст, Header/Footer, CTA, FAQ-вопросы, ALT, ссылки, canonical, hreflang и JSON-LD types.
5. Keywords сопоставлены с Title, Description, H1, H2/H3, основным текстом, FAQ и анкорами. Exact и смысловое совпадение разделены.
6. Оценка — среднее 12 критериев 0–10 × 10. Это внутренняя экспертная оценка, не Google score.

## Ограничения

- `next start` не смог открыть локальный порт из-за sandbox EPERM. Поэтому HTTP status подтверждён наличием HTML-файла production build и обозначен как build status, а не как live HTTP response.
- Нет доступа к GSC, GA4 и актуальному нейтральному Google SERP.
- Частотность и KD не пересчитывались; неизвестные значения не заменялись нулями.
- CRM-материалы не включались и не публиковались.
- Скрипт аудита не меняет исходные файлы сайта.

## Файлы исходного кода

- `app/(uk)/about/page.tsx`
- `app/(uk)/insights/[slug]/page.tsx`
- `app/(uk)/insights/page.tsx`
- `app/(uk)/page.tsx`
- `app/(uk)/portfolio/[project]/page.tsx`
- `app/(uk)/portfolio/page.tsx`
- `app/(uk)/services/business-automation/page.tsx`
- `app/(uk)/services/crm-development/page.tsx`
- `app/(uk)/services/ecommerce-development/page.tsx`
- `app/(uk)/services/mobile-app-development/page.tsx`
- `app/(uk)/services/mvp-development/page.tsx`
- `app/(uk)/services/saas-development/page.tsx`
- `app/(uk)/services/technical-seo/page.tsx`
- `app/(uk)/services/web-application-development/page.tsx`
- `app/(uk)/services/web-development/page.tsx`
- `app/(uk)/services/website-maintenance/page.tsx`
- `app/(uk)/services/website-optimization/page.tsx`
- `app/(uk)/services/website-redesign/page.tsx`
- `app/[locale]/about/page.tsx`
- `app/[locale]/insights/[slug]/page.tsx`
- `app/[locale]/insights/page.tsx`
- `app/[locale]/page.tsx`
- `app/[locale]/portfolio/[project]/page.tsx`
- `app/[locale]/portfolio/page.tsx`
- `app/[locale]/services/business-automation/page.tsx`
- `app/[locale]/services/crm-development/page.tsx`
- `app/[locale]/services/ecommerce-development/page.tsx`
- `app/[locale]/services/mobile-app-development/page.tsx`
- `app/[locale]/services/mvp-development/page.tsx`
- `app/[locale]/services/saas-development/page.tsx`
- `app/[locale]/services/technical-seo/page.tsx`
- `app/[locale]/services/web-application-development/page.tsx`
- `app/[locale]/services/web-development/page.tsx`
- `app/[locale]/services/website-maintenance/page.tsx`
- `app/[locale]/services/website-optimization/page.tsx`
- `app/[locale]/services/website-redesign/page.tsx`
- `components/AboutLongform/AboutLongform.tsx`
- `components/HomePageContent/HomePageContent.tsx`
- `components/InsightPage/InsightPage.tsx`
- `components/InsightStructuredData/InsightStructuredData.tsx`
- `components/InsightsIndexPage/InsightsIndexPage.tsx`
- `components/MarketingHero/MarketingHero.tsx`
- `components/PortfolioCasePage/PortfolioCasePage.tsx`
- `components/PortfolioCaseStructuredData/PortfolioCaseStructuredData.tsx`
- `components/PortfolioPageContent/PortfolioPageContent.tsx`
- `components/ProjectInquiry/ProjectInquiry.tsx`
- `components/ServicePage/ServicePage.tsx`
- `components/SiteFooter/SiteFooter.tsx`
- `components/SiteHeader/SiteHeader.tsx`
- `lib/about-content.ts`
- `lib/insight-content.ts`
- `lib/insight-seo.ts`
- `lib/portfolio-case-content.ts`
- `lib/portfolio-case-generated.ts`
- `lib/portfolio-projects.ts`
- `lib/seo.ts`
- `lib/service-content-p1.ts`
- `lib/service-content-p2.ts`
- `lib/service-content.ts`
- `lib/site-content.ts`
- `lib/site-layout.ts`
