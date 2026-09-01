# Контекст проекта

Lexora — мультиязычное веб-приложение для изучения иностранных слов. Пользователь создаёт личные наборы, добавляет слова вручную или списком, а на будущих этапах приложение сможет искать готовую запись в общей библиотеке и предлагать проверенный результат повторно.

## Архитектурный статус

- Этапы 0–1.2 завершены как локальный интерактивный прототип без серверного слоя.
- Архитектура Stage 2 утверждена; Stage 2.1 подготовил Supabase SSR foundation, Stage 2.2 добавил каталог `languages`, Stage 2.3 — защищённую основу `profiles`, а Stage 2.4 — подключённые learning languages. Auth и пользовательские данные ещё не подключены к интерфейсу.
- Stage 2 включает Supabase foundation, Auth, profiles, языковые настройки, личные наборы и карточки, RLS и защиту admin.
- AI, shared dictionary, SRS, реальный progress, payments, public sharing, marketplace и модерация словаря не входят в Stage 2.

### Supabase foundation

- Установлены только официальные `@supabase/supabase-js` и `@supabase/ssr`.
- Browser и server clients находятся в `src/lib/supabase`; server client использует async `cookies()` и актуальные cookie handlers `getAll`/`setAll`.
- `src/proxy.ts` обновляет SSR Auth cookies через `getClaims()`, но не реализует route authorization.
- Без Supabase environment variables Proxy работает как no-op, поэтому текущий demo UI, локальная разработка и сборка не требуют настроенного проекта.
- `src/lib/supabase/database.types.ts` генерируется Supabase CLI из linked development schema и подключён к browser/server clients; вручную придуманная схема не используется.

Для локальной разработки нужно создать игнорируемый Git файл `.env.local`:

```dotenv
NEXT_PUBLIC_SUPABASE_URL=<Project URL из Supabase Dashboard>
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=<Publishable key из Supabase Dashboard>
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

В Vercel эти переменные задаются отдельно для Production и Preview. `NEXT_PUBLIC_SITE_URL` в Production содержит основной HTTPS-домен; для Preview используется URL соответствующего deployment/environment и он не хардкодится в исходном коде. Server/service-role key на Stage 2.1 не используется.

## Карточка слова

Будущая карточка содержит исходное слово, перевод, альтернативные переводы, часть речи, артикль и род (когда применимо), множественное число, формы глагола, пример и его перевод, уровень, категории и эмодзи.

Уровень карточки хранится как A1, A2, B1, B2, C1, C2 или `null`. Пользователь не выбирает уровень личного набора: это derived value, который позднее будет вычисляться по уровням содержащихся в наборе карточек. Пока данных недостаточно, интерфейс показывает «Уровень пока не определён»; после вычисления возможны одиночный уровень, диапазон вроде A1–A2 или статус «Смешанный уровень». Для официального набора уровень задаёт редактор.

На Stage 2 карточка личного набора является snapshot: перевод сохраняется в самой карточке, а его язык определяется через `set.base_language_code`. `base_language_code` не дублируется в `set_cards`. Будущие nullable-ссылки на `dictionary_entry_id` и `dictionary_translation_id` смогут связать snapshot с каноническим словарём без обязательной зависимости личных карточек от словаря.

## Основные модули

- Регистрация.
- Личные наборы.
- Общая библиотека.
- Официальные наборы.
- Обучение.
- Прогресс.
- Админ-панель.
- Генерация через ИИ.

## Языки

Языковая модель содержит три независимых понятия:

- `interface_language` — язык интерфейса; начальные значения `ru` и `uk`.
- `base_language` — язык перевода и объяснений; начальные значения `ru` и `uk`.
- `learning_language` — изучаемый язык; начальные значения `es` и `en`.

Языки хранятся в таблице `languages` как нормализованные BCP47-compatible `language_code`, а не в PostgreSQL enum. Новые языки добавляются данными без изменения схемы. Архитектура предусматривает будущие learning languages `de`, `pl`, `fr`, `it` и другие, а также будущие base languages `pl`, `en` и другие. Польский — обычный язык и может использоваться как base или learning language.

Профиль хранит текущие `interface_language_code` и `base_language_code`. Несколько включённых learning languages хранятся отдельно; максимум один из них активен благодаря partial unique index, а обычное переключение выполняется транзакционной RPC `set_active_learning_language()`.

Каждый личный набор имеет ровно один `learning_language_code` и ровно один `base_language_code`. Смешанные base languages внутри набора запрещены. Изменение base language профиля влияет только на новые наборы и не меняет существующие наборы или переводы карточек.

Будущий общий словарь является language-neutral и строится как `dictionary_entries → dictionary_senses → dictionary_translations`. Эти таблицы не создаются в Stage 2.

### Каталог языков Stage 2.2

- Первая migration создаёт только `public.languages` и шесть записей `ru`, `uk`, `es`, `en`, `de`, `pl`.
- `ru` и `uk` включены как interface/base languages; `es` и `en` — как learning languages; `de` и `pl` остаются выключенными future entries.
- RLS включён. Роли `anon` и `authenticated` имеют только `SELECT`; catalog mutations выполняются migrations/admin SQL.
- UI продолжает использовать текущий `LanguageProvider` и mock-данные до этапа profiles/user languages.

### Profiles foundation Stage 2.3

- `public.profiles` использует `auth.users.id` как primary key с cascade delete и хранит nullable `display_name`, роль `user/admin`, nullable interface/base language и timestamps.
- До onboarding оба language code остаются `null`; defaults `ru`/`uk` не назначаются. `display_name`, если задан, должен быть уже обрезан и иметь длину 1–80 символов.
- `AFTER INSERT` trigger на `auth.users` вызывает `security definer`-функцию с пустым `search_path`, создаёт профиль с ролью только `user` и не читает role/display name из metadata. `ON CONFLICT (id) DO NOTHING` делает повторный вызов безопасным, не перезаписывая существующий профиль.
- RLS разрешает authenticated-пользователю читать только собственный профиль. Изменять напрямую можно только колонку `display_name`; INSERT, DELETE, изменение `role` и language columns отозваны на уровне grants.
- Изменение `updated_at` выполняет отдельный компактный trigger. Языковые настройки будут изменяться контролируемым flow следующего этапа.
- Схема и RLS проверены на linked development project транзакционным тестом; тестовые `auth.users` откатились и не остались в проекте.
- Profiles по-прежнему не подключены к UI; текущие demo и mock flows не менялись.

### User languages foundation Stage 2.4

- `public.user_languages` связывает профиль с learning language, хранит `is_active` и timestamps; primary key — `(user_id, language_code)`.
- Partial unique index по `user_id WHERE is_active = true` гарантирует максимум один active language. Требование «минимум один active» намеренно не добавлено: при отсутствии подключённых языков active rows может быть 0.
- Пользовательские INSERT/UPDATE/DELETE отозваны. Все изменения выполняются через `enable_learning_language(language_code)`, `set_active_learning_language(language_code)` и `disable_learning_language(language_code)`.
- RPC проверяют `auth.uid()`, работают только с данными текущего пользователя, валидируют `languages.learning_enabled` при подключении и берут row lock на профиль для сериализации конкурентных mutations.
- Первый подключённый язык становится active; следующий добавляется inactive. При удалении active replacement выбирается детерминированно: минимальный `user_languages.created_at`, затем `languages.sort_order`, затем `language_code`.
- Если удаляется последний язык, 0 строк и 0 active допустимы. Deferred trigger для обязательного active language не используется.
- RLS разрешает authenticated-пользователю читать только собственные language rows; anon не имеет доступа.
- UI, `LanguageProvider`, Auth/onboarding и demo ES/EN flows остаются локальными и не используют новую таблицу до следующего этапа.

## Текущая структура интерфейса

- Маршруты реализованы через Next.js App Router в `src/app`.
- Общие компоненты находятся в `src/components`.
- TypeScript-типы находятся в `src/types`, тестовые локальные данные — в `src/lib/mock-data.ts`.
- Интерфейс этапа 1 работает без серверного слоя и сохраняет интерактивное состояние только до перезагрузки страницы.
- Этап 1.1 использует полноэкранный `AppShell` с внутренней прокруткой рабочей области и отдельными режимами фокуса для карточек и теста.
- Активный язык хранится в React Context через `LanguageProvider`; подключённые языки и выбор сбрасываются после перезагрузки.
- Локальные наборы, официальные наборы, слова и статистика разделены по кодам `es` и `en`.
- Ввод слова и каноническая словарная карточка представлены отдельными TypeScript-сущностями.
- Текущие mock-типы и данные ещё ограничены `ru`, `es` и `en`; их обобщение выполняется поэтапно в Stage 2.
- Текущее определение языка по письменности является временным прототипом. Будущая модель использует `language_code`, confidence, clarification и manual override и не считает отсутствие украинских букв доказательством русского языка.
- App Router публикует Web App Manifest и Apple Web App metadata; приложение поддерживает запуск с домашнего экрана iPhone в standalone-режиме без service worker и offline-cache.
