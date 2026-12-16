# Финальная performance-проверка

Дата отчёта: 2026-12-15. Task №15 закрыл локальные Lighthouse-прогоны: 72/72 initial Mobile/Desktop, 10 повторов и 5 медианных worst-профилей. Подробно: [task15-lighthouse-results.csv](./task15-lighthouse-results.csv) и [task15-final-readiness-report.md](./task15-final-readiness-report.md).

## Что подтверждено сейчас

- npm run build: PASS, 134 маршрута сгенерированы;
- локальный next start: 36/36 сервисных URL отвечают 200;
- после analytics-правки type-check и production build проходят;
- Web Vitals-код существует и отправляет CLS/FCP/INP/LCP/TTFB при наличии GA4; это не является свежим измерением;
- события обращения теперь имеют locale и page path.
- Lighthouse Mobile: Performance 97–100, median 98; FCP/LCP median 1,994 с; TBT median 5,5 мс; CLS 0.
- Lighthouse Desktop: Performance 100; FCP median 0,365 с; LCP median 0,623 с; TBT 0; CLS 0.
- JS transfer median: 175,3 KB Mobile и 211,1 KB Desktop; resources median: 450,7 KB и 600,0 KB соответственно.

## Исторический локальный baseline

Из docs/seo/performance-optimization-report.md, три запуска на одной локальной production-сборке:

| Профиль | Performance | Accessibility | Best Practices | SEO | FCP | LCP | TBT | CLS |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Mobile, median | 87 | 100 | 100 | 100 | 1,66 с | 3,95 с | 49,5 мс | 0 |
| Desktop, median | 96 | 100 | 100 | 100 | 0,41 с | 1,45 с | 0 мс | 0 |

Эти цифры являются лабораторным локальным baseline, а не CrUX/production CWV. Основной остаточный риск — мобильный LCP hero-изображения и разброс под throttling.

## Статус

**PASS для локальной сборки / NOT TESTED для live:** текущие локальные замеры завершены; TBT не представляется как INP. PageSpeed Insights/CrUX после публикации требуют отдельного доступа.
