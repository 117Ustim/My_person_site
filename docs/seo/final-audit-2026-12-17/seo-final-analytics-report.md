# Финальный отчёт по аналитике и формам

## Источник событий

В проекте присутствует GA4-механизм через `@next/third-parties/google`, отложенная загрузка после взаимодействия/idle и события `contact_click`, `contact_channel_click`, `generate_lead`, `web_vitals`. `web_vitals` передаёт имя, значение, rating, path и navigation type после готовности аналитики. Preview-окружение исключается.

Контактная форма передаёт `locale` и `page_path`. `generate_lead` создаётся после успешного API-ответа и не создаётся для ignored/duplicate/error и WhatsApp handoff. API содержит валидацию payload, honeypot, duplicate/rate protection и каналы email/Telegram/WhatsApp согласно текущему исходному коду.

## Безопасные локальные проверки

GET `/api/contact` → 405; invalid POST → 400; honeypot POST → 202 с `ignored: true`. Реальные email, Telegram или WhatsApp сообщения не отправлялись. Браузерный тест использует только mock/валидацию и не инициирует клиентскую доставку.

## OpenSEO и GA4

Использован существующий OpenSEO-проект `f1c54ed9-1112-4320-8ed6-f2656f45a492`; GA4 подключён для `https://117m.com.ua/`. Запрос органических landing pages за 14.09–14.12.2026 вернул `0/0` строк. Это результат выбранного read-only запроса, а не вывод об отсутствии подключения.

Live GA4 DebugView, фактическая доставка Resend/Telegram, consent-поведение и production env не проверялись, потому что commit/push/deploy и реальные сообщения запрещены текущим ТЗ.
