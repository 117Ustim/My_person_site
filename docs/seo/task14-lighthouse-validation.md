# Task №14. Lighthouse и производительность

> Ограничение закрыто Task №15: новые результаты 72/72 initial и повторы находятся в [task15-lighthouse-results.csv](./task15-lighthouse-results.csv).

Дата: 2026-12-15. Объект: 36 коммерческих URL локальной production-сборки, Mobile и Desktop.

## Статус текущего измерения

Новые Lighthouse-прогоны **NOT TESTED/BLOCKED**. В проекте нет Lighthouse CLI, Playwright и доступного Chromium backend. Live PageSpeed/CrUX без отдельного разрешения также не запускались. Поэтому исторические цифры ниже не выдаются за результат Task №14.

Ожидаемый объём: `36 × 2` профиля, затем повторные прогоны страниц с худшими результатами. Выполнено: `0/72` новых измерений.

| Метрика | Task №14 | Комментарий |
|---|---|---|
| Performance | NOT TESTED | Нет текущего Lighthouse run |
| Accessibility | NOT TESTED | SSR и AX smoke не заменяют аудит Lighthouse |
| Best Practices | NOT TESTED | Нет текущего Lighthouse run |
| SEO | NOT TESTED | Технический SSR baseline вынесен в другой отчёт |
| LCP/FCP | NOT TESTED | Нет свежего лабораторного замера |
| TBT | NOT TESTED | Не подменять TBT показателем INP |
| CLS | NOT TESTED | Нет свежего лабораторного замера |
| Speed Index | NOT TESTED | Нет свежего лабораторного замера |
| JavaScript/resources | NOT TESTED | Нет сопоставимого browser trace |

## Исторический локальный baseline

Из `docs/seo/performance-optimization-report.md`, не из текущего прогона Task №14:

| Профиль | Performance | Accessibility | Best Practices | SEO | FCP | LCP | TBT | CLS |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Mobile, median | 87 | 100 | 100 | 100 | 1,66 с | 3,95 с | 49,5 мс | 0 |
| Desktop, median | 96 | 100 | 100 | 100 | 0,41 с | 1,45 с | 0 мс | 0 |

Эти значения полезны только как старый ориентир при сопоставимом окружении. Они не доказывают текущие Core Web Vitals, реальные INP или production performance.

## Решение

Регрессию, вызванную Task №14, не подтверждено. Единственная правка Task №14 касается условий отправки analytics-события и не меняет загрузку страниц. Перед публикацией нужен отдельный инструментальный прогон 36 URL на Mobile/Desktop с фиксацией версии браузера, throttling, медианных повторов и объёма ресурсов.
