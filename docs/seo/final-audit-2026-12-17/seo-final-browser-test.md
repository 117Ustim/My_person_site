# Финальный браузерный smoke-тест

Дата: 17 декабря 2026 года. Среда: локальная Next.js production-сборка `http://localhost:3100`, headless Chromium, без внешних отправок.

## Результат

**PASS — 20 проверок:** 10 маршрутов в desktop viewport `1440×1000` и mobile viewport `390×844`.

Проверенные маршруты:

- `/`, `/ru`, `/en`;
- `/services/web-development`, `/ru/services/web-development`, `/en/services/web-development`;
- `/ru/services/technical-seo`, `/ru/insights/technical-seo-guide`;
- `/ru/services/crm-development`, `/ru/insights/custom-crm-guide`.

На всех проверках:

- HTTP status — `200`;
- ровно один `<main>` и один `<h1>`;
- доступна группа из трёх локализованных ссылок языка; на mobile проверено через меню;
- горизонтального overflow нет;
- console errors и page errors не обнаружены;
- canvas глобуса присутствует на desktop и mobile.

## Интерактивность и аналитическая безопасность

- CTA открывает inquiry dialog на desktop и mobile;
- пустая форма не проходит HTML/полевую валидацию;
- закрытие диалога работает;
- реальный email, Telegram, WhatsApp и Telegram/GA4 production delivery не запускались;
- browser test использовал только локальную валидацию, без отправки пользовательских сообщений.

Проверка подтверждает поведение локальной сборки, но не заменяет live production smoke после разрешённого deploy.
