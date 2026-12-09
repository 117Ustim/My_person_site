# Историческая запись: административная панель удалена

Дата: 2026-12-08  
Проект: AU Studio / 117m.com.ua  
Статус: текущая рабочая копия больше не содержит admin-маршрутов и авторизации.

## Что было найдено до удаления

В исходной версии действительно существовали:

- `/admin/login` с формой email/пароля;
- `/admin/analytics` со статистикой посещений;
- server actions входа и выхода;
- `lib/admin-auth.ts` с `scrypt`-проверкой и HMAC-cookie;
- owner-логика в `/api/visits`.

Эта функциональность была добавлена в Git-истории коммитами `f6175be` и `4be3547`, а не создана в рамках текущего SEO-этапа.

## Что удалено

- `app/(uk)/admin/login/*`;
- `app/(uk)/admin/analytics/*`;
- `lib/admin-auth.ts`;
- переменные `ADMIN_EMAIL`, `ADMIN_PASSWORD_HASH`, `ADMIN_SESSION_SECRET` из `.env.example`;
- проверка admin-cookie и классификация owner-визитов в `/api/visits`;
- owner-события и чтение admin-аналитики из `lib/visit-analytics.ts`;
- исключения `/admin` из Google Analytics и Web Vitals;
- правило `/admin/` в `robots.txt`.

## Что сохранено

Публичный `/api/visits` продолжает работать как счётчик посещений: сохраняются проверка допустимой страницы, фильтрация ботов, rate limit, visitor cookie и Redis-счётчики. Визиты владельца больше не выделяются отдельно и при обычном посещении обрабатываются как обычные human-визиты.

Публичные страницы, SEO metadata, sitemap, локализация, контактный API и WebGL-глобус не удалялись.

## Security-остаток

После удаления панели больше не требуется проверять пароль, сессию или admin authorization. Для оставшихся публичных API актуальны только их собственные проверки: валидация `/api/contact`, rate limit `/api/visits`, security headers и dependency scan.

## Проверка после удаления

После изменения необходимо подтвердить `npx tsc --noEmit --incremental false`, `npm run build`, `git diff --check` и отсутствие `/admin` в build manifest. Production, commit, push и deploy выполняются только отдельной командой владельца проекта.
