# Task №14. Проверка формы и аналитики

> Mock-проверка и browser matrix Task №15 расширили этот source-review: см. [task15-analytics-validation.md](./task15-analytics-validation.md).

Дата: 2026-12-15. Реальные заявки, Email, Telegram и WhatsApp-сообщения не отправлялись; production GA4 не загрязнялся тестовыми событиями.

## Статический результат

| Проверка | Статус | Evidence |
|---|---|---|
| `contact_channel_click` | PASS | Один вызов на выбор канала; передаются `channel`, `location`, `locale`, `page_path` |
| `generate_lead` для Email/Telegram | PASS | Вызывается после успешного ответа контактного API и только при `!result.ignored` |
| Существующие `contact_click` и `web_vitals` | PASS по исходнику | Footer сохраняет contact click для каналов, Web Vitals сохраняет отдельное событие; Task №14 их не дублирует и не отключает |
| `generate_lead` для honeypot | PASS | Ответ `ignored` не создаёт lead |
| `generate_lead` для WhatsApp | FIXED | Удалён вызов после открытия `wa.me`: открытие внешнего чата не доказывает доставку |
| Дублирование события | PASS по исходнику | В компоненте один вызов каждого целевого события |
| Fallback mailto/Telegram-share | PASS | Нет ложного `generate_lead` |
| `GET /api/contact` | PASS | Локально отвечает 405 |
| Невалидный `POST /api/contact {}` | PASS | Локально отвечает 400, внешняя доставка не запускается |
| Mock/browser flow | NOT TESTED | Нет стабильного Playwright/Chromium backend |
| Фактическая GA4-регистрация | BLOCKED | Нет доступа к GA4 test mode/DebugView |

## Важное ограничение

Событие `contact_channel_click` фиксирует выбор канала. Для Email и Telegram `generate_lead` означает подтверждённый успешный ответ локального API, но не подтверждение того, что письмо/сообщение прочитано получателем. Для WhatsApp событие намеренно не создаётся на этапе внешнего handoff. Если позже появится серверная подтверждаемая отправка WhatsApp, событие нужно привязать именно к её успешному ответу.

## Что проверять после разрешения

1. В изолированной тестовой среде выполнить mock `200`, `202 ignored`, `400`, `502` и проверить ровно один `generate_lead` только для успешного не-ignored ответа.
2. В GA4 DebugView проверить `contact_channel_click` и `generate_lead` с `locale` и `page_path`.
3. Проверить несколько локалей и страниц, не отправляя реальные сообщения в production.
