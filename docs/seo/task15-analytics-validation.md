# Task №15. Форма заявки и аналитические события

Дата: 2026-12-15. Тестирование выполнено в локальной production-сборке через Playwright 1.66.0 и Google Chrome 159.0.8154.59. Все обращения к `/api/contact` перехватывались mock-ответами; реальные Email, Telegram и WhatsApp не отправлялись.

## Результат mock-проверки

| Сценарий | Статус | Результат |
|---|---|---|
| Пустая форма | PASS | 3 обязательных поля получают `aria-invalid`, API не вызывается, lead не создаётся |
| Email, mock 200 | PASS | 1 `contact_channel_click` + 1 `generate_lead`; проверены `locale=en` и точный `page_path` |
| Повторная отправка | PASS | 2 API-запроса и 2 channel-click, но только 1 `generate_lead`; второй mock отвечает duplicate 409 |
| Telegram, mock 200 | PASS | 1 channel-click + 1 lead с `method=telegram` и `locale=ru` |
| Mock `202 { ignored: true }` | PASS | channel-click есть, `generate_lead` отсутствует |
| Mock `429` | PASS | показана ошибка доставки, `generate_lead` отсутствует |
| WhatsApp handoff | PASS | API не вызывается, `window.open` получает `https://wa.me/...`, `generate_lead` отсутствует |
| Открытие/закрытие модалки | PASS | В основной матрице 252/252: modal открывается, focus остаётся внутри dialog, Escape закрывает |

## События

В mock-слоях через `dataLayer` подтверждены:

- `contact_channel_click`: `channel`, `location: inquiry_modal`, `locale`, `page_path`;
- `generate_lead`: только после mock-ответа `200` без `ignored`;
- `web_vitals`: существующее событие сохраняется и содержит `page_path`, `metric_name`, `metric_value`, `metric_id`, `metric_rating`, `navigation_type`.

`contact_click` в footer сохранён статическим source-review. Фактическая отправка событий в GA4 намеренно заблокирована в тесте: запросы к Google Analytics/Tag Manager перехватывались, чтобы не загрязнять production-аналитику. Поэтому GA4 DebugView имеет статус **NOT TESTED**.

Сообщения `Failed to load resource` в изолированных сценариях относятся к намеренно заблокированным внешним GA-ресурсам и mock-ответам 409/429; ошибок JavaScript приложения в полном browser-прогоне не обнаружено.

## Ограничения

- mock подтверждает клиентскую логику, но не доставку реального письма или сообщения;
- WhatsApp подтверждён только до вызова внешнего handoff, что намеренно не считается лидом;
- production GA4, реальные формы и публичный домен не проверялись.
