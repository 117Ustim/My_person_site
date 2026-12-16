# Task №15. Техническая и dependency-проверка

Дата: 2026-12-15. Scope: локальная production-сборка, исходники и локальные публичные маршруты. Активное сканирование production, `/api/*` на публичном домене и нагрузочные тесты не выполнялись.

## Инструменты и статусы

| Проверка | Инструмент/версия | Статус | Результат |
|---|---|---|---|
| TypeScript | TypeScript из проекта, Node 22.23.2 | PASS | `npx tsc --noEmit --incremental false` |
| Production build | Next.js 15.5.29 | PASS | 134 маршрута сгенерированы |
| Syntax lint | ESLint 10.17.0 + `@typescript-eslint/parser` 8.76.0 во временном каталоге | PASS с ограничением | TS/TSX parse-check прошёл; в проекте нет ESLint script/config/rules |
| Static web-stack audit | `audit-web-stack/scripts/audit.sh`, offline | PASS с ограничениями | findings не обнаружены |
| Production dependency audit | `npm audit --omit=dev` через официальный registry | PASS | 0 info/low/moderate/high/critical; 26 prod packages |
| Offline dependency audit | `npm audit --offline --omit=dev` | PASS с ограничением | 0 reported vulnerabilities; freshness базы не используется как доказательство online актуальности |
| Trivy/Grype | не установлены | NOT TESTED | установка/сканирование не требовались для локального read-only baseline |
| Semgrep registry | не запускался | NOT TESTED | registry download отдельно не разрешался |
| ZAP/Nuclei | не запускались | NOT TESTED | active/security traffic не входит в scope |

ESLint, Playwright и Lighthouse устанавливались только во временный каталог `/private/tmp/task15-tools`; `package.json`, lock-файл и production dependencies проекта не изменялись. После временной установки `npm ls` в рабочем `node_modules` показывал два extraneous-пакета (`@emnapi/runtime`, `@img/sharp-wasm32`), но они не входят в manifest и не имеют обнаруженных audit advisories; автоматически удалять их нельзя без отдельной dependency-проверки.

## Локальные HTTP и SEO boundary checks

- 36/36 коммерческих URL: `200`, один H1, metadata, canonical, 4 hreflang, JSON-LD и FAQ sync;
- 126/126 sitemap URL: `200`, canonical, H1, hreflang, JSON-LD, без случайного noindex;
- `sitemap.xml`: 200, 126 уникальных URL;
- `robots.txt`: 200, `Allow: /`, `Disallow: /api/`, sitemap указан;
- известные старые `/portfolio?project=...`: `308` на canonical portfolio route для UA/RU/EN;
- неизвестный portfolio slug не получает ложный redirect;
- `GET /api/contact`: 405;
- пустой `POST /api/contact {}`: 400, внешняя доставка не запускается;
- preview noindex-защита и существующие security headers не изменялись.

## Ограничения

Online npm audit не является полным DAST. Не подтверждены production headers, live deployment, GA4, авторизованные сценарии и внешние сервисные интеграции. CSP/HSTS, инфраструктура и authentication не менялись.
