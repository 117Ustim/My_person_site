# Task №14. Браузерная валидация коммерческих страниц

> Отчёт superseded Task №15: полная матрица теперь PASS в [task15-browser-validation.csv](./task15-browser-validation.csv), а итоговая оценка находится в [task15-final-readiness-report.md](./task15-final-readiness-report.md).

Дата: 2026-12-15. Цель: локальная production-сборка, 36 коммерческих URL, ширины 320/375/390/414/768/1024/1440 px.

## Итог

Полный браузерный прогон **BLOCKED**, а не PASS: в окружении нет Playwright, Chromium и другого управляемого headless-браузера. Native Chrome fallback позволил выполнить только один ограниченный smoke-test страницы `/services/technical-seo` на локальном production-сервере. SSR-аудит не засчитывается заменой браузерной проверки.

Ожидаемая матрица: `36 × 7 = 252` viewport-состояния. Выполнено: один ручной desktop smoke, без достоверных визуальных скриншотов. Скриншотный API fallback вернул пустое белое изображение, поэтому артефактом его не считаю.

## Доступность инструментов

| Инструмент | Результат |
|---|---|
| Playwright | Не установлен |
| Chromium/Chrome DevTools automation | Не доступен как стабильный управляемый backend |
| Lighthouse CLI | Не установлен, см. отдельный отчёт |
| Native Chrome fallback | Частично доступен, вкладки/размеры и модальные сценарии не контролируются надёжно |

## Выполненный smoke-test

| Проверка | URL | Результат | Доказательство |
|---|---|---|---|
| Первый рендер production-сборки | `/services/technical-seo` | PASS в ограниченном smoke | AX tree содержит title, header, hero, основной контент и footer |
| Заголовок и структура | `/services/technical-seo` | PASS в smoke | Один H1 и 24 H2 видны в дереве доступности |
| Оглавление | `/services/technical-seo` | PASS в smoke | 24 ссылки TOC присутствуют после hero |
| Якорь | `/services/technical-seo#service-intro` | PASS в smoke | Клик по пункту TOC изменил URL на `#service-intro` |
| Визуальный screenshot | `/services/technical-seo` | NOT TESTED | Fallback screenshot вернул пустой белый кадр |
| Модальное окно заявки | Любой URL | NOT TESTED | Native fallback попал в сторонние вкладки; интеракция не засчитана |
| Консоль браузера | Все URL | NOT TESTED | Надёжного console listener нет |

## Матрица ширин

| Ширина | Первый экран | Hero/H1 | TOC/якоря | Карточки/таблицы/FAQ | CTA/модалка | Overflow/перекрытия | Keyboard/focus |
|---:|---|---|---|---|---|---|---|
| 320 | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED |
| 375 | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED |
| 390 | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED |
| 414 | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED |
| 768 | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED |
| 1024 | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED |
| 1440 | WARNING: один technical-seo smoke | WARNING | PASS: TOC/якорь в smoke | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED |

## Не выдаём за проверенное

- отсутствие горизонтального скролла на всех ширинах;
- перекрытие hero, TOC, таблиц, FAQ, CTA и floating actions;
- мобильная клавиатура, focus trap и закрытие модалки по Escape;
- переключение языков в браузере;
- отсутствие JavaScript ошибок;
- визуальное соответствие скриншотам.

Для закрытия BLOCKED нужен отдельный запуск с установленным Playwright/Chromium или ручной QA на всех 36 страницах. Установка инструмента и изменение зависимостей в Task №14 не выполнялись.
