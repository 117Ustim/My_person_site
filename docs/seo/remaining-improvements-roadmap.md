# Remaining improvements roadmap

## P0 — блокеры

**Нет подтверждённых P0.** Локальная сборка и SSR baseline стабильны.

## P1 — до публикации или сразу после неё

**Нет подтверждённых P1 в коде.** Критичные внешние проверки заблокированы отсутствием согласованного production read-only scope, а не дефектом приложения.

## P2 — ближайший цикл

1. Read-only production smoke 36 URL + sitemap/robots/canonical/hreflang после подтверждения границ.
2. Browser QA на семи viewport: проверить compact TOC, native anchors, модалку, клавиатуру, focus return и отсутствие overflow.
3. Lighthouse/PageSpeed sample с тремя запусками mobile/desktop; отдельно следить за hero LCP.
4. Подключить post-release GA4/GSC validation: события, locale, page path, index coverage, query/page pairs.
5. Провести native editorial review uk/ru/en и убрать только реально неестественные формулировки.
6. Усилить E-E-A-T: подтверждённые результаты кейсов, разрешения на screenshots, author/about signals и реальные proof points.
7. После staging-проверки перевести CSP из Report-Only в enforcing и рассмотреть HSTS includeSubDomains/preload; не делать это вслепую на production.
8. Повторить online npm audit в окружении с актуальной advisory database.

## P3 — после данных

- добавить lastModified в sitemap, когда появятся достоверные даты обновления;
- пересмотреть два общих EN FAQ только при появлении query-level evidence;
- уточнить semantic mapping по фактическим Volume/KD и конверсионным данным;
- обновить scorecard после первых 2–4 недель GSC/GA4.
