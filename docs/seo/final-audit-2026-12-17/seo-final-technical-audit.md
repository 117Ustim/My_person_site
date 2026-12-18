# Финальный технический SEO-аудит

## Объём и метод

Проверены исходники Next.js, локальная production-сборка, sitemap, SSR HTML, JSON-LD, language links и 51 legacy redirect. Контентная семантика сверена с картой этапа 3 и фактическими секциями страниц. OpenSEO использован read-only; платные внешние исследования не запускались.

## PASS в локальной проверке

| Проверка | Результат |
|---|---:|
| Sitemap | 126 уникальных URL |
| HTTP | 126/126 — `200` |
| `<main>` | 126/126 — ровно один |
| H1 | 126/126 — ровно один |
| Title/description | 126/126 |
| Уникальность title/description/canonical | 126/126 |
| Canonical | 126/126 |
| hreflang | 126/126 × 4 (`uk`, `ru`, `en`, `x-default`) |
| HTML `lang` | 126/126 |
| Языковые ссылки | 126/126 × 3 anchor; language buttons — 0 |
| JSON-LD | 126 страниц, 0 ошибок разбора |
| Legacy redirects | 51/51: `308` → `200`, без цепочек |
| TypeScript | `npx tsc --noEmit --pretty false` — exit 0 |
| Build | `npm run build` — exit 0; 134 маршрута |
| Безопасные проверки формы | GET 405; invalid POST 400; honeypot 202 |

## SEO-контент

- 412 ключей сверены с исходной картой; потерянных пар «ключ + язык» нет;
- 117 частичных запросов разобраны индивидуально в `seo-final-partial-keyword-review.csv`;
- 25 условных коммерческих запросов кластеризованы и проверены в `seo-final-commercial-25-review.csv`;
- 17 переназначенных запросов проверены в `seo-final-reassigned-17-review.csv`;
- статус ограничения по производительности оставлен только для 22 performance-запросов;
- 126 URL, 36 service URL и существующие insight/portfolio paths сохранены.

## Сохранено без изменений

- маршруты, sitemap/robots-поведение и архитектура App Router;
- JSON-LD набор: `ProfessionalService 126`, `WebSite 126`, `Article 27`, `BreadcrumbList 114`, `FAQPage 63`, `Service 36`, `CreativeWork 51`;
- глобус, canvas/WebGL, Three.js, animation-логика и performance-правки предыдущих задач;
- дизайн и CTA-механика, кроме точечных SEO-текстов, перечисленных в before/after отчёте.

## Внешние данные и ограничения

Существующий OpenSEO-проект `f1c54ed9-1112-4320-8ed6-f2656f45a492` доступен; подключены GSC `sc-domain:117m.com.ua` и GA4 `https://117m.com.ua/`. GSC использован для read-only query/page проверки. GA4 organic landing pages за выбранный период вернул `0/0` строк. SERP/Keyword Planner и live Lighthouse не запускались. Production smoke невозможен без разрешённого deploy; текущая задача запрещает commit, push и deploy.
