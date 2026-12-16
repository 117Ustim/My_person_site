# Task №15. Финальный readiness-отчёт AU Studio

Дата: 2026-12-15. Локальная production-сборка `/Users/ustim/IT/Repositore/person_site`.

## Итоговый статус

| Область | Статус |
|---|---|
| Локальная техническая версия | **LOCAL READY WITH WARNINGS** |
| Browser QA 36 × 7 | **PASS** |
| Lighthouse Mobile/Desktop | **PASS** для локальных лабораторных условий |
| Форма и mock-аналитика | **PASS** |
| Dependency/security baseline | **PASS с ограничениями** |
| Публичный production `https://117m.com.ua` | **PRODUCTION NOT VERIFIED** |

Критических регрессий после исправления не осталось в выполненной локальной матрице. Google Search Console, native editorial review и будущие коммерческие результаты не проверялись и сами по себе не блокируют техническую локальную готовность. Production остаётся отдельным статусом, потому что owner authorization на read-only smoke не предоставлялась.

## Инструменты

- Node.js `22.23.2`, npm `10.9.8`;
- Google Chrome `159.0.8154.59`;
- Playwright `1.66.0`, установлен во временный каталог и использован с системным Chrome;
- Lighthouse `13.8.0`, установлен во временный каталог;
- ESLint `10.17.0` + `@typescript-eslint/parser` `8.76.0`, временный syntax-check без проектных правил;
- `audit-web-stack` offline и `npm audit --omit=dev` через официальный npm registry.

Отдельный Chromium и Puppeteer не были установлены: доступного Google Chrome оказалось достаточно для Playwright и Lighthouse. Инструменты тестирования не добавлялись в `package.json`, lock-файл или production dependencies.

## Исходное и повторное состояние

- До тестирования сохранён dirty worktree: пользовательские изменения предыдущих задач не отменялись.
- `npx tsc --noEmit --incremental false`: PASS.
- `npm run build`: PASS, 134 маршрута.
- `npm run lint`: в проекте отсутствует script и ESLint config; временный TS/TSX parse-check: PASS.
- После подтверждённой проблемы 320 px исправлен только `components/SiteFooter/SiteFooter.module.css`: CSS Grid переведён на `minmax(0, 1fr)` в мобильных правилах.
- После исправления build, SSR, sitemap и полный browser-прогон повторены.

## Browser QA

Всего выполнено **252/252** комбинации: 36 URL × 7 ширин (`320`, `375`, `390`, `414`, `768`, `1024`, `1440`).

| Проверка | Результат |
|---|---:|
| HTTP 200 | 252/252 |
| Горизонтальный overflow | 0 failures |
| Обрезание видимых H1/H2/H3 | 0 failures после CSS fix |
| TOC и anchors | 252/252; click smoke включён на каждой ширине |
| Таблицы, cards, FAQ, images, CTA | 252/252 без structural failure |
| Языковые ссылки | 252/252 structural pass |
| Открытие dialog, focus, Escape | 252/252 |
| Console/page errors | 0 rows |
| Resource failures | 0 rows |
| Визуальные screenshots | 36 типовых/проблемных состояний в `/private/tmp/task15-screenshots` |

Полная строковая матрица: [task15-browser-validation.csv](./task15-browser-validation.csv). Первый прогон выявил настоящий overflow футера на 320 px; после точечной CSS-правки повторный прогон дал ноль failures.

## Lighthouse

Выполнено **72/72 initial** измерения: 36 Mobile и 36 Desktop. Для пяти худших initial-профилей выполнено ещё 10 повторов и рассчитаны 5 медианных строк. TBT записан как TBT; фактический INP не заявляется.

| Профиль | Performance | Accessibility | Best Practices | SEO | FCP median | LCP median | TBT median | CLS median | JS median | resources median |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Mobile, 36 URL | 97–100; median 98 | 100 | 100 | 100 | 1994 мс | 1994 мс | 5,5 мс | 0 | 175,3 KB | 450,7 KB / 30 ресурсов |
| Desktop, 36 URL | 100 | 100 | 100 | 100 | 365 мс | 623 мс | 0 мс | 0 | 211,1 KB | 600,0 KB / 40 ресурсов |

Худшие initial Mobile-профили, для которых сделаны повторы:

| URL | Performance median-3 | LCP median-3 | TBT median-3 |
|---|---:|---:|---:|
| `/services/technical-seo` | 97 | 2174 мс | 13,5 мс |
| `/services/website-optimization` | 97 | 2153 мс | 6 мс |
| `/ru/services/business-automation` | 97 | 2146 мс | 8 мс |
| `/ru/services/website-redesign` | 97 | 2162 мс | 12,5 мс |
| `/ru/services/technical-seo` | 97 | 2167 мс | 10,5 мс |

Пять специально отслеживаемых услуг (`technical-seo`, `website-optimization`, `business-automation`, `website-redesign`, `saas-development`) получили Mobile `97–100` и Desktop `100`. Увеличенный контент не дал подтверждённой серьёзной performance-регрессии в этих локальных условиях. С историческим baseline сравнение только ориентировочное: версии Lighthouse, Chrome и настройки throttling не гарантированно совпадают.

Полные строки и повторы: [task15-lighthouse-results.csv](./task15-lighthouse-results.csv).

## Форма и аналитика

Выполнено 7 изолированных mock-сценариев: invalid fields, Email 200, duplicate retry, Telegram 200, ignored 202, 429 error, WhatsApp handoff. Итог: validation работает, успешный mock создаёт один lead, ignored/error/duplicate/WhatsApp не создают лишний lead. Параметры `locale` и `page_path` подтверждены в `dataLayer`.

Подробности: [task15-analytics-validation.md](./task15-analytics-validation.md).

## Технический SEO и security

- 36/36 коммерческих страниц и 126/126 sitemap URL повторно проверены;
- sitemap, robots, canonical, hreflang, JSON-LD и portfolio redirects PASS;
- `GET /api/contact` = 405, пустой POST = 400;
- online `npm audit --omit=dev` = 0 vulnerabilities;
- offline `audit-web-stack` завершён без findings, но Trivy/Grype/Semgrep registry/ZAP не запускались.

Подробности: [task15-security-validation.md](./task15-security-validation.md).

## Изменённые файлы Task №15

- `components/SiteFooter/SiteFooter.module.css` — точечное исправление 320 px Grid overflow;
- `docs/seo/task15-browser-validation.csv`;
- `docs/seo/task15-lighthouse-results.csv`;
- `docs/seo/task15-analytics-validation.md`;
- `docs/seo/task15-security-validation.md`;
- `docs/seo/task15-final-readiness-report.md`;
- обновления предыдущих SEO-отчётов и `_SESSION_STATE.md`.

Commit, push и production deploy не выполнялись. Оставшиеся ограничения: live production smoke только после отдельного разрешения владельца, фактический GA4 DebugView, GSC и native editorial review.
