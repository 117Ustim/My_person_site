# Чек-лист перед публикацией

## Уже проверено локально

- `npm run build` — PASS, 134 маршрута.
- `npx tsc --noEmit --pretty false` — PASS.
- 126 sitemap URL — 200.
- один `<main>`, один H1, metadata, canonical, hreflang и JSON-LD — PASS.
- 51 legacy redirect — 308 → 200 без цепочек.
- безопасные проверки API формы — PASS; реальные сообщения не отправлялись.
- браузерный smoke — PASS: 20/20 desktop/mobile проверок, CTA/форма/языки без JS-ошибок и overflow.
- globe/design/animation/performance scope — сохранены.

## Перед разрешённым deploy

1. Просмотреть diff и CSV владельцем семантики.
2. Выполнить deploy в согласованное окружение.
3. Проверить live `/`, `/ru`, `/en`, 36 service URL, sitemap, robots, canonical/hreflang и 51 legacy redirect.
4. Проверить GA4 DebugView и Search Console без отправки тестовых клиентских сообщений.
5. Повторить PageSpeed/Lighthouse mobile и desktop после прогрева кэша; не менять глобус в рамках этой SEO-задачи.
6. Сопоставить URL Inspection и sitemap с canonical/hreflang.

## После публикации

- День 0–1: HTTP, console, forms/anti-spam, GA4 events, Search Console sitemap.
- День 7: coverage/indexing, новые impressions/clicks, ошибки и redirect chains.
- День 14–30: query/page cannibalization, CTR, intent mismatches, title/description.
- День 60–90: решение о новых посадочных только на основании спроса, SERP и фактических данных.

Commit, push и deploy в рамках текущего задания не выполнялись.
