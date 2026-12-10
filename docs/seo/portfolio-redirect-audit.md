# Аудит постоянных SEO-редиректов портфолио

Дата проверки: 10 декабря 2026 года.

## Итог

Реализован серверный HTTP 308 для старого формата URL портфолио:

```text
/{locale?}/portfolio?category={category}&project={project}
→ /{locale?}/portfolio/{project}
```

Редирект работает только для существующего `project`, проверяемого через реестр `isPortfolioCaseSlug` из `lib/portfolio-case-content.ts`. Префикс языка берётся только из фиксированного набора маршрутов `/portfolio`, `/ru/portfolio` и `/en/portfolio`.

`category` и `project` удаляются из целевого URL. Остальные параметры запроса, включая `utm_*`, сохраняются. Порядок query-параметров не имеет значения. Запросы без `project` и запросы с неизвестным slug не перенаправляются.

## Таблица 51 перенаправления

Проверка выполнена на локальном production server, собранном через `npm run build` и запущенном командой `next start -p 3101`. В таблице показана каноническая часть `Location`; отдельный тест с `utm_source`, `utm_medium` и `utm_campaign` подтвердил сохранение этих параметров.

| № | Язык | Категория | Старый URL | Location | Новый URL | Старый HTTP | Новый HTTP |
|---:|:---:|:---:|---|---|---|---:|---:|
| 1 | uk | sites | `/portfolio?category=sites&project=polehenko-vibe` | `/portfolio/polehenko-vibe` | `/portfolio/polehenko-vibe` | 308 | 200 |
| 2 | uk | sites | `/portfolio?category=sites&project=luxury-travel` | `/portfolio/luxury-travel` | `/portfolio/luxury-travel` | 308 | 200 |
| 3 | uk | sites | `/portfolio?category=sites&project=vetscanct-site` | `/portfolio/vetscanct-site` | `/portfolio/vetscanct-site` | 308 | 200 |
| 4 | uk | sites | `/portfolio?category=sites&project=olive-oil` | `/portfolio/olive-oil` | `/portfolio/olive-oil` | 308 | 200 |
| 5 | uk | sites | `/portfolio?category=sites&project=childrens-party` | `/portfolio/childrens-party` | `/portfolio/childrens-party` | 308 | 200 |
| 6 | uk | sites | `/portfolio?category=sites&project=modular-house` | `/portfolio/modular-house` | `/portfolio/modular-house` | 308 | 200 |
| 7 | uk | sites | `/portfolio?category=sites&project=idento` | `/portfolio/idento` | `/portfolio/idento` | 308 | 200 |
| 8 | uk | sites | `/portfolio?category=sites&project=diamant` | `/portfolio/diamant` | `/portfolio/diamant` | 308 | 200 |
| 9 | uk | sites | `/portfolio?category=sites&project=boostify` | `/portfolio/boostify` | `/portfolio/boostify` | 308 | 200 |
| 10 | uk | crm | `/portfolio?category=crm&project=vetscanct` | `/portfolio/vetscanct` | `/portfolio/vetscanct` | 308 | 200 |
| 11 | uk | crm | `/portfolio?category=crm&project=beauty-master-crm` | `/portfolio/beauty-master-crm` | `/portfolio/beauty-master-crm` | 308 | 200 |
| 12 | uk | crm | `/portfolio?category=crm&project=sport-base-crm` | `/portfolio/sport-base-crm` | `/portfolio/sport-base-crm` | 308 | 200 |
| 13 | uk | crm | `/portfolio?category=crm&project=auto-service-crm` | `/portfolio/auto-service-crm` | `/portfolio/auto-service-crm` | 308 | 200 |
| 14 | uk | mobile | `/portfolio?category=mobile&project=medscanner` | `/portfolio/medscanner` | `/portfolio/medscanner` | 308 | 200 |
| 15 | uk | mobile | `/portfolio?category=mobile&project=sports-crm` | `/portfolio/sports-crm` | `/portfolio/sports-crm` | 308 | 200 |
| 16 | uk | mobile | `/portfolio?category=mobile&project=air-scanner` | `/portfolio/air-scanner` | `/portfolio/air-scanner` | 308 | 200 |
| 17 | uk | mobile | `/portfolio?category=mobile&project=swipeshot` | `/portfolio/swipeshot` | `/portfolio/swipeshot` | 308 | 200 |
| 18 | ru | sites | `/ru/portfolio?category=sites&project=polehenko-vibe` | `/ru/portfolio/polehenko-vibe` | `/ru/portfolio/polehenko-vibe` | 308 | 200 |
| 19 | ru | sites | `/ru/portfolio?category=sites&project=luxury-travel` | `/ru/portfolio/luxury-travel` | `/ru/portfolio/luxury-travel` | 308 | 200 |
| 20 | ru | sites | `/ru/portfolio?category=sites&project=vetscanct-site` | `/ru/portfolio/vetscanct-site` | `/ru/portfolio/vetscanct-site` | 308 | 200 |
| 21 | ru | sites | `/ru/portfolio?category=sites&project=olive-oil` | `/ru/portfolio/olive-oil` | `/ru/portfolio/olive-oil` | 308 | 200 |
| 22 | ru | sites | `/ru/portfolio?category=sites&project=childrens-party` | `/ru/portfolio/childrens-party` | `/ru/portfolio/childrens-party` | 308 | 200 |
| 23 | ru | sites | `/ru/portfolio?category=sites&project=modular-house` | `/ru/portfolio/modular-house` | `/ru/portfolio/modular-house` | 308 | 200 |
| 24 | ru | sites | `/ru/portfolio?category=sites&project=idento` | `/ru/portfolio/idento` | `/ru/portfolio/idento` | 308 | 200 |
| 25 | ru | sites | `/ru/portfolio?category=sites&project=diamant` | `/ru/portfolio/diamant` | `/ru/portfolio/diamant` | 308 | 200 |
| 26 | ru | sites | `/ru/portfolio?category=sites&project=boostify` | `/ru/portfolio/boostify` | `/ru/portfolio/boostify` | 308 | 200 |
| 27 | ru | crm | `/ru/portfolio?category=crm&project=vetscanct` | `/ru/portfolio/vetscanct` | `/ru/portfolio/vetscanct` | 308 | 200 |
| 28 | ru | crm | `/ru/portfolio?category=crm&project=beauty-master-crm` | `/ru/portfolio/beauty-master-crm` | `/ru/portfolio/beauty-master-crm` | 308 | 200 |
| 29 | ru | crm | `/ru/portfolio?category=crm&project=sport-base-crm` | `/ru/portfolio/sport-base-crm` | `/ru/portfolio/sport-base-crm` | 308 | 200 |
| 30 | ru | crm | `/ru/portfolio?category=crm&project=auto-service-crm` | `/ru/portfolio/auto-service-crm` | `/ru/portfolio/auto-service-crm` | 308 | 200 |
| 31 | ru | mobile | `/ru/portfolio?category=mobile&project=medscanner` | `/ru/portfolio/medscanner` | `/ru/portfolio/medscanner` | 308 | 200 |
| 32 | ru | mobile | `/ru/portfolio?category=mobile&project=sports-crm` | `/ru/portfolio/sports-crm` | `/ru/portfolio/sports-crm` | 308 | 200 |
| 33 | ru | mobile | `/ru/portfolio?category=mobile&project=air-scanner` | `/ru/portfolio/air-scanner` | `/ru/portfolio/air-scanner` | 308 | 200 |
| 34 | ru | mobile | `/ru/portfolio?category=mobile&project=swipeshot` | `/ru/portfolio/swipeshot` | `/ru/portfolio/swipeshot` | 308 | 200 |
| 35 | en | sites | `/en/portfolio?category=sites&project=polehenko-vibe` | `/en/portfolio/polehenko-vibe` | `/en/portfolio/polehenko-vibe` | 308 | 200 |
| 36 | en | sites | `/en/portfolio?category=sites&project=luxury-travel` | `/en/portfolio/luxury-travel` | `/en/portfolio/luxury-travel` | 308 | 200 |
| 37 | en | sites | `/en/portfolio?category=sites&project=vetscanct-site` | `/en/portfolio/vetscanct-site` | `/en/portfolio/vetscanct-site` | 308 | 200 |
| 38 | en | sites | `/en/portfolio?category=sites&project=olive-oil` | `/en/portfolio/olive-oil` | `/en/portfolio/olive-oil` | 308 | 200 |
| 39 | en | sites | `/en/portfolio?category=sites&project=childrens-party` | `/en/portfolio/childrens-party` | `/en/portfolio/childrens-party` | 308 | 200 |
| 40 | en | sites | `/en/portfolio?category=sites&project=modular-house` | `/en/portfolio/modular-house` | `/en/portfolio/modular-house` | 308 | 200 |
| 41 | en | sites | `/en/portfolio?category=sites&project=idento` | `/en/portfolio/idento` | `/en/portfolio/idento` | 308 | 200 |
| 42 | en | sites | `/en/portfolio?category=sites&project=diamant` | `/en/portfolio/diamant` | `/en/portfolio/diamant` | 308 | 200 |
| 43 | en | sites | `/en/portfolio?category=sites&project=boostify` | `/en/portfolio/boostify` | `/en/portfolio/boostify` | 308 | 200 |
| 44 | en | crm | `/en/portfolio?category=crm&project=vetscanct` | `/en/portfolio/vetscanct` | `/en/portfolio/vetscanct` | 308 | 200 |
| 45 | en | crm | `/en/portfolio?category=crm&project=beauty-master-crm` | `/en/portfolio/beauty-master-crm` | `/en/portfolio/beauty-master-crm` | 308 | 200 |
| 46 | en | crm | `/en/portfolio?category=crm&project=sport-base-crm` | `/en/portfolio/sport-base-crm` | `/en/portfolio/sport-base-crm` | 308 | 200 |
| 47 | en | crm | `/en/portfolio?category=crm&project=auto-service-crm` | `/en/portfolio/auto-service-crm` | `/en/portfolio/auto-service-crm` | 308 | 200 |
| 48 | en | mobile | `/en/portfolio?category=mobile&project=medscanner` | `/en/portfolio/medscanner` | `/en/portfolio/medscanner` | 308 | 200 |
| 49 | en | mobile | `/en/portfolio?category=mobile&project=sports-crm` | `/en/portfolio/sports-crm` | `/en/portfolio/sports-crm` | 308 | 200 |
| 50 | en | mobile | `/en/portfolio?category=mobile&project=air-scanner` | `/en/portfolio/air-scanner` | `/en/portfolio/air-scanner` | 308 | 200 |
| 51 | en | mobile | `/en/portfolio?category=mobile&project=swipeshot` | `/en/portfolio/swipeshot` | `/en/portfolio/swipeshot` | 308 | 200 |

## Проверка безопасности и поведения

- `project` проверяется через существующий allow-list `isPortfolioCaseSlug`; неизвестные значения не попадают в `Location`.
- `Location` строится из фиксированного языкового префикса и проверенного slug; внешние URL и открытые редиректы невозможны.
- `category` и `project` удаляются из результата, остальные query-параметры сохраняются.
- Проверены оба порядка параметров: `category → project` и `project → category`.
- Запросы только с `category` возвращают `200` без редиректа.
- Неизвестный `project` возвращает `200` без редиректа.
- URL без query возвращает `200` без редиректа.
- Все целевые страницы отвечают `200` без следующего `Location`; цепочек и циклов нет.
- Клиентская карусель и полноэкранный просмотр не изменялись. Middleware срабатывает только на базовых маршрутах портфолио и не вмешивается в `/portfolio/{project}`.
- Резервная ветка старых ссылок удалена из `components/ServicePage/ServicePage.tsx`; текущие внутренние ссылки сервисных страниц используют `/portfolio/{project}`.

## SEO-проверки

На локальном production build подтверждено:

- sitemap: `200`, 126 URL, 126 уникальных URL;
- старые query-URL в sitemap: 0;
- новые project URL в sitemap: 51 из 51;
- отсутствующие или лишние project URL: 0;
- HTTP-ошибки при проверке 126 sitemap-страниц: 0;
- старые query-ссылки в HTML 126 публичных страниц: 0;
- canonical новых project-страниц: 51 из 51 корректны;
- `uk`, `ru`, `en`, `x-default` hreflang на project-страницах: без ошибок;
- robots.txt: `200`, абсолютная ссылка на production sitemap присутствует.

Старые URL не блокировались в `robots.txt`, генератор sitemap не менялся.

## Изменённые файлы

- `middleware.ts` — серверные 308-редиректы для шести базовых локализованных маршрутов портфолио.
- `components/ServicePage/ServicePage.tsx` — удалена устаревшая резервная генерация `?category=...&project=...`.
- `docs/seo/portfolio-redirect-audit.md` — этот отчёт.
- `_SESSION_STATE.md` — запись о реализации и проверках.

## Ограничения проверки

Локальные TypeScript, production build и HTTP-проверки выполнены успешно. Browser CLI/Playwright/Chrome automation в окружении отсутствует, поэтому визуальный клик-тест фильтров, карусели, полноэкранного просмотра и кнопок браузера в этой сессии не выполнялся.

Production-домен `https://117m.com.ua` после изменения намеренно не проверялся и не обновлялся: commit, push и deploy запрещены текущим запросом. До deploy Production продолжает обслуживать предыдущую версию без этих 308-правил. После deploy необходимо повторить HTTP-проверку 51 старого URL на Production.

## Результаты команд

- `npx tsc --noEmit --incremental false` — успешно.
- `npm run build` — успешно, Next.js 15.5.29, 134 маршрута.
- `git diff --check` — успешно.
- Локальный HTTP-аудит 51 старого URL — 51×308.
- Локальный HTTP-аудит 51 новых URL — 51×200.
