# Дорожная карта

- **Этап 0. Основа проекта — завершён.**
- **Этап 1. Статический интерфейс — завершён.**
- **Этап 1.1. Компактный интерфейс ежедневного приложения — завершён.**
- **Этап 1.2. Двунаправленное создание словарных карточек — завершён.**

## Этап 2. Supabase, Auth и реальные личные данные — запланирован

Реализуется небольшими последовательными шагами:

1. **Stage 2 architecture — завершено:** зафиксировать SQL design, RLS matrix и границы Stage 2.
2. **Stage 2.1 Supabase foundation — завершено локально:** установить официальные clients, определить env contract, добавить browser/server helpers, SSR cookies и Next.js 16 `proxy.ts` с fail-safe без credentials.
3. **Development environment — завершено:** development project создан, linked через project-local CLI и проверен с реальными локальными variables. Production/Vercel Auth redirects настраиваются перед соответствующим deployment.
4. **Stage 2.2 languages — завершено:** создан каталог `languages` с BCP47-compatible codes, шестью seed records, read-only RLS и generated Database types.
5. **Stage 2.3 profiles foundation — завершено:** создан `profiles`, безопасный profile trigger, nullable interface/base language, ограниченный update `display_name`, RLS и generated types.
6. **Stage 2.4 user languages — завершено:** создан `user_languages`, partial unique index одного active language, transactional enable/switch/disable RPC, RLS и generated types.
7. **Stage 2.5 Auth flows/onboarding foundation:** реализовать email/password registration, email confirmation, login, logout, forgot/reset password и подготовить onboarding на реальных profile/language данных.
8. Добавить DAL-проверки пользователя и роли; защитить admin одновременно на сервере и через RLS.
9. Подключить языковые настройки профиля к реальным данным и завершить переход с локального language state.
10. Создать private-only `sets` с одним learning language, одним snapshot base language и derived CEFR status.
11. Убрать неработающий переключатель видимости из `/sets/new` и перевести создание/список личных наборов с mock-данных на Supabase.
12. Создать snapshot-модель `set_cards` без дублирования `base_language_code` и подключить добавление/просмотр карточек.
13. Перевести personal learn/test flows на реальные set IDs, не добавляя SRS и реальный progress.
14. Проверить RLS двумя пользовательскими аккаунтами, невозможность self-promotion, Auth flows и чистое применение migrations.
15. Выполнить Preview-проверку на Vercel и только после неё применить production migrations.

Stage 2 не включает AI, shared dictionary implementation, SRS, real progress, payments/Premium, public sharing, marketplace, German/Polish UI rollout и dictionary moderation.

- Этап 3. Общий словарь, senses и многоязычный поиск — запланирован.
- Этап 4. Добавление слов с dictionary lookup — запланирован.
- Этап 5. Генерация карточек через ИИ — запланирован.
- Этап 6. Режимы обучения — запланирован.
- Этап 7. Админ-панель и официальные наборы — запланирован.
- Этап 8. Публикация MVP — запланирован.
- Этап 9. Монетизация — запланирован.
- Этап 10. Грамматические уроки и курсы — запланирован.
- Этап 11. Дополнительные языки — запланирован.
