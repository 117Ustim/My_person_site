# Финальная предпубликационная проверка 117m.com.ua

Период проверки: 17–18 декабря 2026 года. Проверены локальная Next.js production-сборка `http://localhost:3100` и опубликованный production `https://117m.com.ua`. Коммит, push и production deploy выполнены после отдельного разрешения владельца.

## Итоговый статус

**READY WITH WARNINGS**

Production опубликован и live smoke прошёл. Статус не повышен до `READY FOR DEPLOY`, потому что Lighthouse Mobile/Desktop, live Preview, GA4 DebugView, Redis duplicate/rate-limit и реальная доставка сообщений остаются не проверены.

## Сводка проверок

| Контроль | Статус | Результат |
|---|---|---|
| 36 service URL × 6 viewport | PASS | 216/216 комбинаций прошли HTTP, CTA, оглавление, язык, overflow и JS-контроль. |
| Глобус на шести viewport | PASS | 6/6 проверок; canvas присутствует, overflow и JS-ошибок нет. Глобус, WebGL и анимации не изменялись. |
| Lighthouse Mobile/Desktop | NOT VERIFIED | 72 строки в отдельном CSV; CLI отсутствует, установка запрещена, новые цифры не выдумывались. |
| Analytics и Contact API mock | PASS | Все безопасные mock-сценарии прошли; реальные события и сообщения не отправлялись. |
| Production SEO/runtime settings | PASS | Локально: sitemap 126/126, robots, canonical, hreflang, noindex и security headers проверены. |
| Live Production | PASS | Deployment READY; 126/126 live URL HTTP 200, 36/36 service URL HTTP 200. |
| Live Preview | NOT VERIFIED | Отдельный preview endpoint не проверялся. |
| Полнота публичных страниц | PASS | 126/126 URL из sitemap вернули HTTP 200 локально и live. |
| Полнота SEO-записей | PASS | 412 уникальных keyword-language записей; исходное ядро 296 строк сохранено отдельно. |
| TypeScript | PASS | `npx tsc --noEmit --pretty false` завершён с exit 0. |
| Production build | PASS | `npm run build`, Next.js 15.5.29, 134 маршрута. |
| Dependency audit | PASS | `npm audit --offline --audit-level=high`: 0 vulnerabilities; обновление зависимостей не выполнялось. |
| Git diff whitespace | PASS | `git diff --check` без ошибок. |
| Отдельный lint/test script | NOT VERIFIED | В `package.json` нет отдельных `lint` и `test` scripts; build и smoke-проверки прошли. |

## Браузерная проверка

Проверены размеры `375×812`, `390×844`, `768×1024`, `1024×768`, `1440×900`, `1920×1080` для всех 12 сервисных маршрутов в `uk`, `ru` и `en`.

Проверялись:

- отсутствие горизонтального переполнения и fixed-элементов за viewport;
- HTTP 200, один `main` и один H1;
- открытие CTA-модального окна и закрытие;
- наличие оглавления, существование anchor-target и переход по anchor;
- работа language switcher, включая мобильное меню на ширинах до 1030 px;
- console/page errors;
- наличие canvas глобуса на главной странице.

Результат: 216/216 service PASS и 6/6 globe PASS. Детализация находится в [seo-final-browser-validation.csv](./seo-final-browser-validation.csv).

Первый harness на части планшетных/desktop запусков зафиксировал сетевые `ERR_NETWORK_CHANGED`/`ERR_INTERNET_DISCONNECTED` от отложенного GA при изолированном окружении. Это не было принято за ошибку приложения: все 36 URL на `1024×768` и все 36 URL на `1440×900` повторно проверены с локальной GA-заглушкой и дали 36/36 PASS. Примечание сохранено в CSV.

На `1920×1080` первый 900-мс замер глобуса попал до появления canvas; повтор через 900 мс, 3 с и 7 с дал `canvas=1` и отсутствие JS-ошибок. Дизайн, globe runtime и animation code не менялись.

## Lighthouse

Файл [seo-final-lighthouse-validation.csv](./seo-final-lighthouse-validation.csv) содержит 72 требуемые записи: 36 URL × Mobile/Desktop. Все имеют статус `NOT VERIFIED` с причиной: Lighthouse CLI отсутствует в окружении, а установка новых зависимостей запрещена.

Исторические PageSpeed/Lighthouse значения не использовались как доказательство отсутствия регрессии. Поэтому этот отчёт не утверждает, что текущий performance score улучшился или сохранился. Глобус и существующая performance-архитектура намеренно не трогались.

## Analytics и Contact API

Безопасные результаты подробно вынесены в [seo-final-analytics-validation.md](./seo-final-analytics-validation.md). PASS получили:

- GA `config`/`page_view`-инициализация в локальном dataLayer;
- `contact_click` в footer;
- `contact_channel_click` для каналов формы;
- один `generate_lead` после mock HTTP 200;
- отсутствие `generate_lead` после mock HTTP 503;
- honeypot `ignored` с HTTP 202;
- mock duplicate HTTP 409 без повторного `generate_lead`;
- WhatsApp handoff без ложного `generate_lead`.

Внешние Google Analytics, Telegram и WhatsApp запросы перехватывались. Реальный email/Telegram/WhatsApp, live GA4 DebugView и Redis production protection не запускались.

## Production и preview

Локальная production-проверка дала:

- `robots.txt`: `Allow: /`, `Disallow: /api/`, абсолютный `https://117m.com.ua/sitemap.xml`;
- `sitemap.xml`: 126 уникальных URL, без localhost/API URL;
- все 126 URL из sitemap: HTTP 200;
- контрольный service HTML: canonical на `https://117m.com.ua/...`, 4 hreflang, noindex отсутствует;
- security headers: `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, HSTS и CSP Report-Only;
- Contact API: GET 405, invalid JSON 400, oversized body 413, honeypot 202 ignored.

Для `VERCEL_ENV=preview` исходная конфигурация задаёт `X-Robots-Tag: noindex, nofollow, noarchive`, metadata noindex, `robots Disallow: /`, пустой sitemap и отключённую GA. Live preview endpoint не проверялся, поэтому это подтверждение конфигурации, а не опубликованного deployment.

### Live production после deploy

- Коммит: `8445cbd` (`release: finalize SEO validation`);
- Vercel deployment: `dpl_3FYqacXtxPUPBK4rgxDB53qP2H8z`;
- состояние: `READY`, target `production`, alias `https://117m.com.ua`;
- live sitemap: 126 URL, 126 уникальных, все HTTP 200;
- live service URL: 36/36 HTTP 200;
- live robots: `Allow: /`, `Disallow: /api/`, абсолютный sitemap;
- live HTML: 126/126 canonical, 126/126 × 4 hreflang, 0 реальных meta robots/noindex, 0 `X-Robots-Tag` noindex;
- совпадения слова `noindex` на шести страницах относятся к содержательному тексту technical SEO, а не к директивам индексации.

## SEO-целостность и исправленные отчёты

- 412 финальных записей: `uk 99`, `ru 133`, `en 180`, 412 уникальных пар «ключ + язык»;
- исходное ядро: 296 записей — `uk 72`, `ru 96`, `en 128`;
- публичная структура: 126 страниц, включая 36 service URL;
- 32 частично покрытых и 50 требующих проверки намерения запросов искусственно не внедрялись;
- исправлено экранирование последней строки `seo-final-validation-report.csv`;
- добавлены target URL для `MVP development for startups` и `startup MVP development`;
- в `seo-final-reassigned-17-review.csv` указаны фактические старые и новые H1.

CSV-отчёты после исправлений разобраны повторно: строки имеют согласованное число полей, потерянных keyword-language пар нет.

## Ограничения перед публикацией

1. Выполнить отдельный preview smoke: HTTP, robots, sitemap, canonical/hreflang и noindex.
2. Запустить Lighthouse Mobile/Desktop в одинаковой среде после появления доступного CLI и сравнить результаты с утверждённым baseline.
3. Проверить фактический Redis duplicate/rate-limit и доставку сообщений контролируемым тестом владельца.

До этих действий объективный статус остаётся **READY WITH WARNINGS**. Production deploy выполнен; live GA4 DebugView, Redis delivery и Lighthouse остаются отдельными контрольными шагами.
