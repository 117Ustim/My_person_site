# Финальная проверка аналитики и Contact API

Дата: 17 декабря 2026 года. Среда: локальная production-сборка `http://localhost:3100`, headless Chromium, без реальных внешних отправок.

## Методика

Проверка выполнена безопасными mock-сценариями. Запросы к Google Tag/Analytics и WhatsApp/Telegram перехватывались браузером и блокировались; реальные события в рабочую аналитику и реальные сообщения не отправлялись. Ответы `/api/contact` для success/error/duplicate подменялись только в браузере. Honeypot-проверка выполнена фактическим локальным POST без доставки.

## Результаты

| Проверка | Статус | Фактический результат |
|---|---|---|
| `page_view` | PASS | В локальном dataLayer зафиксирована GA `config`-инициализация; внешний GA-запрос намеренно заблокирован mock-защитой. |
| `contact_click` | PASS | Клик по email в footer создал событие с `channel=email`, `location=footer`. |
| `contact_channel_click` | PASS | Email и WhatsApp в модальном окне создали события с каналом, локалью и `page_path`. |
| Успешный контактный API | PASS | Mock HTTP 200 привёл к статусу успеха и одному `generate_lead`. |
| Ошибка контактного API | PASS | Mock HTTP 503 не создал `generate_lead`. |
| `ignored` | PASS | Фактический локальный POST с honeypot вернул HTTP 202 и `{ ok: true, ignored: true }`. |
| `duplicate` | PASS | Повторная mock-отправка с HTTP 409 обработана как success без второго `generate_lead`. |
| Отсутствие повторной регистрации заявки | PASS | При двух submit-вызовах: два `contact_channel_click`, один `generate_lead`; второй ответ — duplicate. |
| WhatsApp без ложного `generate_lead` | PASS | Зафиксирован WhatsApp handoff через перехваченный `window.open`; `generate_lead` отсутствует. |
| Реальный GA4 DebugView | NOT VERIFIED | Production-аналитика намеренно не вызывалась в рамках безопасного локального теста. |
| Реальная доставка email/Telegram | NOT VERIFIED | Реальные сообщения запрещены текущим заданием и не отправлялись. |
| Redis duplicate/rate-limit на production | NOT VERIFIED | Живой Redis и production delivery не трогались; проверены контракт API, honeypot и UI-ветка mock 409. |

## Контрольные детали

- HTTP-страница для браузерных сценариев: 200.
- Проверены локализованные поля формы, валидация, email success, API error, duplicate и WhatsApp handoff.
- Внешние запросы к `googletagmanager.com`, `google-analytics.com`, `wa.me` и `t.me` не выпускались за пределы mock-перехвата.
- Тестовые данные (`qa@example.com`, имя и текст заявки) не передавались внешним сервисам.

Итог безопасной mock-проверки: **PASS**. Live production telemetry и фактическая доставка остаются **NOT VERIFIED** до разрешённого post-deploy smoke-теста.
