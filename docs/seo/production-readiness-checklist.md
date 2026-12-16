# Production readiness checklist

Дата: 2026-12-15. Публикация намеренно не выполнялась. Подробный итог: [Task №15 final readiness report](./task15-final-readiness-report.md).

| Блок | Статус | Evidence / комментарий |
|---|---|---|
| Production build | PASS | npm run build, 134 routes |
| TypeScript | PASS | npx tsc --noEmit --incremental false |
| Diff hygiene | PASS | git diff --check |
| 36 service SSR URLs | PASS | 36/36 local HTTP 200 |
| Title/description/H1 | PASS | 36/36 |
| Canonical/hreflang/lang | PASS | 36/36; 4 hreflang |
| FAQ visible ↔ JSON-LD | PASS | 36/36 |
| TOC anchors and position | PASS | 36/36; after hero |
| Sitemap/robots | PASS | sitemap 126 уникальных URL, robots 200; локально проверены 126/126 URL |
| Pricing policy | PASS | fixed-price/range/discount patterns absent |
| Dialog semantics | FIXED | aria-labelledby/aria-describedby и связи ошибок формы добавлены |
| Static security audit | PASS with limitation | offline audit без findings; online tools skipped |
| npm audit | PASS with limitation | offline DB: 0 reported vulnerabilities; freshness unknown |
| Form POST / email / Telegram | NOT TESTED | реальные заявки не отправлялись; пустой POST локально отвечает 400 |
| Live production GET/HEAD | BLOCKED | нужен explicit read-only scope |
| Browser responsive QA | PASS | Playwright + Chrome: 252/252, 36 screenshots, 0 overflow/console/resource failures |
| Current Lighthouse / PageSpeed | PASS локально | 72/72 initial, 10 повторов, 5 median worst profiles; live PageSpeed/CrUX не запускались |
| GA4 event receipt | PASS mock / NOT TESTED live | mock dataLayer проверен; DebugView/production receipt не подключены |
| GSC indexing/query data | NOT TESTED | connector/access отсутствует |
| Native editorial review | NOT TESTED | нужна ручная проверка трёх языков |
| Production deploy | NOT RUN | по условию задачи |

## Перед публикацией

1. Подтвердить owner/authorization для read-only проверки только https://117m.com.ua, GET/HEAD, без API/POST/авторизации и с низкой частотой запросов; использовать [отдельный план](./task14-production-read-only-plan.md).
2. Проверить live 36 URL, sitemap, robots, canonical, hreflang и preview/production noindex.
3. Для дальнейших изменений повторять QA на 320/375/390/414/768/1024/1440; текущая матрица уже закрыта Task №15.
4. Отправить одну тестовую заявку только в согласованной тестовой среде или вручную проверить каналы без реальной доставки.
5. После публикации проверить GA4 contact_channel_click и generate_lead с параметрами locale / page_path, затем GSC URL Inspection и sitemap.
6. Сделать Lighthouse/PageSpeed representative sample и зафиксировать реальные CWV.
