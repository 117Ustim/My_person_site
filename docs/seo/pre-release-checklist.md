# Pre-release SEO и performance checklist

Дата: 2026-12-08  
Окружение: локальная production-сборка; production не изменялся.

## Текущий статус

- [x] 3 локали: uk без префикса, ru `/ru`, en `/en`.
- [x] 12 сервисных кластеров × 3 локали: core, P1 и P2.
- [x] 17 portfolio cases × 3 локали = 51 URL.
- [x] 9 Insights × 3 локали = 27 URL и индекс `/insights`.
- [ ] 3 `mobile-app-cost-calculator` URL: заблокированы до подтверждения модели цены и расчёта.
- [x] 296 строк keyword coverage: 72 uk, 96 ru, 128 en.
- [x] Каннибализация проверена по обязательным парам.

## Технический SEO

- [x] `title`, `description`, H1 и canonical для главной, услуг, кейсов и Insights.
- [x] hreflang `uk`, `ru`, `en`, `x-default`.
- [x] `sitemap.xml` содержит опубликованные локальные маршруты, но не calculator URL.
- [x] `robots.txt` ссылается на sitemap; admin/API не являются SEO-страницами.
- [x] JSON-LD соответствует типу страницы: ProfessionalService, Service, Article, BreadcrumbList, FAQPage, CreativeWork.
- [ ] После production проверить фактическое indexation/canonical в GSC.

## Контент и факты

- [x] Нет неподтверждённых цен, SLA, 24/7, ROI, рейтингов и гарантий позиций.
- [x] SaaS-страница не выдаёт смежные digital-product кейсы за подтверждённые SaaS-кейсы.
- [ ] CRM-скриншоты обезличить или получить письменное разрешение владельца.
- [ ] Перед публикацией вручную проверить украинскую, русскую и английскую редактуру новых страниц.
- [ ] Подтвердить, что все case titles, изображения и ссылки соответствуют фактическим проектам.

## QA маршрутов

- [x] Локальный production smoke 126 индексируемых страниц: HTTP 200, lang, title, H1, canonical, hreflang и JSON-LD.
- [ ] Production smoke всех 12 service URL × 3 локали.
- [ ] Production smoke всех 17 case URL × 3 локали.
- [ ] Production smoke 27 Insights URL и 3 индексных страниц `/insights`.
- [ ] Проверить HTTP 200, lang, title, H1, canonical и отсутствие `/ru/ru` или `/en/en`.
- [ ] Проверить локализованные ссылки, формы, CTA, query-переходы портфолио и keyboard focus.

## Performance и доступность

- [x] `npx tsc --noEmit --incremental false`.
- [x] Финальный `npm run build` после P2/Insights: 135 маршрутов.
- [x] Локальные Lighthouse: Accessibility/Best Practices/SEO 100 по проверенному baseline.
- [ ] Повторить минимум три сопоставимых mobile/desktop замера перед production.
- [ ] Проверить hero/LCP на реальном iOS/Android и физическом touch-устройстве.
- [x] WebGL-глобус имеет server-rendered poster и отложенную инициализацию.

## Аналитика и приватность

- [ ] Проверить GA4/analytics события формы, CTA, locale и service URL в production.
- [ ] Подтвердить отсутствие повторного `page_view` после SPA-навигации.
- [ ] Проверить cookie/consent-поведение согласно фактической юрисдикции и используемым сервисам.
- [ ] Не отправлять в аналитику имена, телефоны, email, CRM-данные или содержимое заявок.
- [x] Admin login, admin routes и admin-сессии удалены; `/api/` остаётся закрытым от индексации через `robots.txt`.

## После релиза

- [ ] Отправить sitemap в GSC и проверить coverage/indexing.
- [ ] Зафиксировать baseline impressions, clicks, CTR, positions, leads и Web Vitals.
- [ ] Через 2–4 недели проверить запросы по страницам и каннибализацию.
- [ ] Ежемесячно обновлять keyword coverage, Insights и off-page link log.

## Блокеры выпуска

1. Санация или разрешение на публикацию CRM-активов.
2. Финальный route/content QA новых P1/P2/Insights страниц.
3. Production build и smoke-test после последнего изменения.
4. Отдельное решение по трём calculator URL после утверждения ценовой модели.
