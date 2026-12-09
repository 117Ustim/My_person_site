# Финальный аудит sitemap.xml и robots.txt

Дата: 2026-12-09  
Проект: `117m.com.ua`  
Режим: read-only аудит, без изменения исходного кода, URL, metadata, дизайна, архитектуры, commit, push и deploy.

## Итог

**Production sitemap/robots в целом соответствуют текущей публичной структуре сайта по результатам локальной production-сборки.** Найдено одно low-severity расхождение сериализации корневого URL: sitemap использует `https://117m.com.ua/`, а canonical/hreflang HTML — `https://117m.com.ua` без завершающего `/`. После нормализации URL это та же корневая страница, но перед публикацией значение лучше унифицировать или подтвердить фактическим редиректом. Sitemap содержит **126** уникальных HTTPS URL на домене `117m.com.ua`: uk — **42**, ru — **42**, en — **42**.

По сборке подтверждено:

- XML корректен и использует namespace `http://www.sitemaps.org/schemas/sitemap/0.9`.
- 36 страниц услуг, 51 страница портфолио, 27 статей Insights.
- Главная, About, Portfolio Index и Insights Index: 4 типа × 3 локали = 12 URL.
- Нет дублей, localhost/Preview-доменов, API, admin и служебных маршрутов.
- Canonical совпадает с sitemap после нормализации trailing slash: 0 расхождений; exact string mismatch — 1, только корень.
- Production HTML не содержит robots/googlebot `noindex`: 0 URL с нежелательным noindex.
- Все страницы имеют build status 200: отсутствуют 0 URL.
- Взаимный hreflang в HTML: полный набор `uk`, `ru`, `en`, `x-default` на каждой странице; exact reciprocal failures — 5 только из-за того же root trailing slash, normalized reciprocal failures — 0.
- Preview-сборка содержит пустой sitemap и `Disallow: /`; все 126 HTML-страниц Preview получили `noindex, nofollow, noarchive` и `googlebot noindex, nofollow, noarchive`.

## Ограничение HTTP-проверки

Live HTTP-проверка production и Vercel Preview в этой сессии не выполнялась: локальный `next start` получает `listen EPERM` от sandbox, а реальный Vercel deploy запрещён задачей. Поэтому:

- status 200, отсутствие редиректов и отсутствие noindex подтверждены **файлами production build и server-rendered HTML**, а не сетевым ответом;
- production `X-Robots-Tag` подтверждён **веткой `next.config.ts`**, где заголовок noindex не добавляется;
- Preview `X-Robots-Tag: noindex, nofollow, noarchive` подтверждён **веткой `next.config.ts`**, но не live HTTP;
- TLS, CDN/Vercel headers, Deployment Protection, фактический ответ Googlebot и внешний DNS не проверялись.

Перед публикацией нужен один read-only внешний smoke после появления Vercel Preview/Production URL: `GET /`, `/sitemap.xml`, `/robots.txt`, один URL каждой локали и проверка response headers. Это не заменяет текущий локальный аудит и не требует изменения кода.

## 1. Production sitemap.xml

Фактический файл сохранён как `production-sitemap.xml`.

| Проверка | Результат | Фактическое основание |
|---|---|---|
| XML parse | ✅ PASS | ElementTree parse без ошибок |
| XML namespace | ✅ PASS | `urlset` + `xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"` |
| URL count | ✅ PASS | 126 |
| Language split | ✅ PASS | uk 42 / ru 42 / en 42 |
| Duplicate URLs | ✅ PASS | 0 duplicates |
| HTTPS + host | ✅ PASS | bad URLs: 0 |
| localhost/Preview/technical host | ✅ PASS | matches: 0 |
| API/admin/service routes | ✅ PASS | matches: 0 |
| Canonical match | ⚠️ WARN | exact mismatches: 1 (только `https://117m.com.ua/` ↔ `https://117m.com.ua`); normalized mismatches: 0 |
| Build existence | ✅ PASS | missing HTML: 0 |
| Production noindex | ✅ PASS | pages with robots/googlebot noindex: 0 |
| Trailing slash | ⚠️ WARN | non-root trailing slash URLs: 0; root sitemap has `/`, HTML canonical/hreflang omit it; live redirect не проверен |
| `<lastmod>` | ✅ INFO | 0 entries; generator does not emit lastmod, so there is no artificial timestamp churn |
| `<changefreq>` / `<priority>` | ✅ INFO | 126 / 126; Google documents these values as ignored, so they do not affect indexing |

### Page-type coverage

| Page type | URL count |
|---|---:|
| Services | 36 |
| Portfolio cases | 51 |
| Insights articles | 27 |
| Home | 3 |
| About | 3 |
| Portfolio index | 3 |
| Insights index | 3 |
| **Total** | **126** |

The sitemap generator enumerates `pageRoutes`, `/insights`, `insightSlugs`, `serviceSlugs`, `portfolioCaseSlugs`, then localizes each path for `ru` and `en`. The exact source is exported in `sitemap-source.txt`.

## 2. International SEO

HTML metadata is the only hreflang mechanism currently implemented. The sitemap does not contain `xhtml:link` annotations, and no second sitemap hreflang mechanism is needed.

For every one of the 126 production pages:

- `hreflang="uk"`, `hreflang="ru"`, `hreflang="en"` and `hreflang="x-default"` exist;
- the current page links to itself; exact self-reference has one root serialization mismatch, normalized self-reference passes for all 126 pages;
- the alternate URLs use HTTPS and `117m.com.ua`;
- reciprocal links return to the source URL after slash normalization: 0 failures; exact string comparison reports 5 root-related mismatches;
- canonical equals the localized URL listed in sitemap after slash normalization: 0 mismatches; exact string comparison reports 1 root-related mismatch.

The language strategy is preserved: Ukrainian default URLs and Russian URLs serve the Ukraine-facing localized structure; English URLs are the international version. Language codes are language codes (`uk`, `ru`, `en`), not country-only values. `x-default` points to the default Ukrainian URL for each group.

## 3. Production robots.txt

Actual generated file saved as `production-robots.txt`:

```text
User-Agent: *
Allow: /
Disallow: /api/

Sitemap: https://117m.com.ua/sitemap.xml
```

Source-level result:

- all user agents: `Allow: /`;
- only `/api/` is disallowed;
- no `/`, `/ru/`, `/en/`, `/services/`, `/portfolio/` or `/insights/` block;
- no CSS, JavaScript, image or `/_next/` block;
- no admin-specific rule remains;
- absolute sitemap URL is `https://117m.com.ua/sitemap.xml`;
- no conflicting user-agent blocks are defined.

The production robots file does not block resources needed for rendering. The `/api/` restriction is appropriate for non-indexable API endpoints and does not block public pages.

## 4. Preview mode

Preview was built locally with `VERCEL_ENV=preview` and an isolated `NEXT_DIST_DIR=.next-index-audit-preview`; no Vercel deployment was performed.

Actual generated Preview files:

```text
User-Agent: *
Disallow: /
```

Preview facts:

- `preview-sitemap.xml` is valid XML with zero `<url>` entries;
- `preview-robots.txt` is `Disallow: /`;
- all 126 Preview HTML pages include `robots=noindex, nofollow, noarchive`;
- all 126 Preview HTML pages include `googlebot=noindex, nofollow, noarchive`;
- `next.config.ts` adds `X-Robots-Tag: noindex, nofollow, noarchive` for `VERCEL_ENV === 'preview'`;
- Preview canonical/hreflang remain production URLs, but noindex prevents Preview indexing and this avoids advertising a temporary host as canonical;
- robots.txt is not a replacement for Vercel Deployment Protection or access control.

Google notes that a crawler must be able to access a page to see its `noindex` meta/header. Therefore the Preview combination is defense-in-depth for a non-public environment, while Deployment Protection remains required. Do not treat `Disallow: /` as the only removal/indexing control.

## 5. Google Search Central alignment

- The sitemap uses absolute, fully qualified HTTPS URLs and is hosted at the root path. Google recommends including URLs intended for search and using canonical URLs in the sitemap.
- The sitemap does not emit artificial `lastmod`; this avoids claiming timestamps that are not verified. `changefreq` and `priority` are retained by the current generator but Google states these values are ignored.
- Each localized HTML page lists itself and all alternates, with reciprocal return links after root-slash normalization and `x-default`, matching Google's localized-versions guidance; the exact root serialization mismatch is documented above.
- Production has no `noindex`; Preview uses both meta/header controls in the generated branch. The HTTP header remains unverified until a real Preview response is available.

Official references:

- https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
- https://developers.google.com/search/docs/specialty/international/localized-versions
- https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag
- https://developers.google.com/search/docs/crawling-indexing/block-indexing

## 6. Findings and recommendations

### PASS

1. Production sitemap and robots cover the current 126-URL public build; one root trailing-slash serialization mismatch remains for approval.
2. All 42/42/42 locale pages are present; all requested service, portfolio and Insights groups are present.
3. Build existence and indexability signals are consistent; canonical/hreflang are consistent after normalization, with the root slash mismatch documented above.
4. Preview has an empty sitemap, disallow-all robots, noindex metadata and source-configured X-Robots-Tag.
5. No source changes were made to resolve or mask findings.

### WARNINGS / release checks

1. Live HTTP is not verified in this sandbox. After Vercel Preview exists, verify response status, redirects, `X-Robots-Tag`, content type and the exact body of `/sitemap.xml` and `/robots.txt`.
2. Deployment Protection must be enabled for Preview; robots.txt alone is not access control.
3. Before release, decide whether the root convention is `https://117m.com.ua` or `https://117m.com.ua/`, then make sitemap/canonical/hreflang/redirect behavior consistent. No source fix was made because this audit is read-only.
4. If `NEXT_PUBLIC_SITE_URL` is overridden in Vercel, verify that Production uses exactly `https://117m.com.ua` and Preview does not replace canonical URLs with a temporary host. No secret values were exported.

No code correction was made. The only source-level recommendation is the root trailing-slash consistency check above; any generator change should be approved separately.

## 7. Artifacts

- `production-sitemap.xml` — exact production build output.
- `production-robots.txt` — exact production build output.
- `preview-sitemap.xml` — exact Preview build output.
- `preview-robots.txt` — exact Preview build output.
- `sitemap-url-audit.csv` — one row for each of 126 production sitemap URLs, including exact and normalized canonical/hreflang checks, build/HTTP basis and production/Preview indexing rules.
- `sitemap-source.txt` — exact `app/sitemap.ts`.
- `robots-source.txt` — exact `app/robots.ts`.
- `indexing-config-source.txt` — relevant metadata, environment and header source without secret values.
