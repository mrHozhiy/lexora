# Принятые решения

- Сначала создаётся веб-приложение.
- Стек: Next.js, TypeScript, Tailwind CSS, Supabase и Vercel.
- Общая библиотека отделена от пользовательских наборов.
- Прогресс каждого пользователя хранится отдельно.
- Перед обращением к ИИ всегда выполняется поиск в библиотеке.
- Ответы ИИ не публикуются без проверки.
- Эмодзи включаются в MVP, изображения откладываются.
- Официальные наборы в будущем могут быть бесплатными, платными или подписочными.
- Платежи не входят в MVP.
- Грамматические уроки предусмотрены архитектурно, но создаются после словарного MVP.
- Секретные ключи никогда не передаются в браузер.
- Пользователь не выбирает уровень личного набора. Уровень вычисляется автоматически по содержащимся в наборе карточкам. Для официальных наборов уровень задаётся редактором.
- Допустимые уровни CEFR: A1, A2, B1, B2, C1 и C2. Уровень карточки может быть не определён; derived-уровень личного набора может быть одиночным, диапазоном или иметь статус «Смешанный уровень».

## Stage 2: языковая модель и данные

- `interface_language`, `base_language` и `learning_language` — независимые понятия.
- Начальные interface/base languages: `ru`, `uk`; начальные learning languages: `es`, `en`.
- Языки хранятся в таблице `languages` как нормализованные BCP47-compatible строки, а не в PostgreSQL enum.
- Новые base и learning languages добавляются без изменения схемы. Польский — обычный `language_code` и может быть как base, так и learning language.
- Один личный набор всегда имеет ровно один `learning_language_code` и ровно один `base_language_code`; смешанные base languages внутри набора запрещены.
- Смена `profile.base_language_code` не меняет существующие наборы и карточки. Старый набор сохраняет исходный base language и translation snapshots; новые наборы получают новый base language по умолчанию.
- На Stage 2 перевод карточки является snapshot, но его язык определяется через родительский набор. `set_cards` не дублирует `base_language_code`.
- Будущие nullable `dictionary_entry_id` и `dictionary_translation_id` смогут связывать карточку с canonical dictionary data.
- Для learning languages действует partial unique index: не более одной строки с `is_active=true` на пользователя. Обычное переключение выполняет транзакционная RPC `set_active_learning_language()`.
- Learning language mutations выполняются только через RPC с row lock на профиль. При удалении active language replacement выбирается по `user_languages.created_at ASC`, затем `languages.sort_order ASC`, затем `language_code ASC`; удаление последнего языка оставляет 0 active rows.
- Deferred constraint trigger для требования «минимум один active» не входит в первую реализацию; при необходимости он добавляется отдельной migration.
- Все личные наборы Stage 2 фактически private. `visibility` хранится с default `private`, public read RLS и public sharing не реализуются, а переключатель видимости не показывается в `/sets/new`.
- Будущий общий словарь имеет language-neutral структуру `dictionary_entries → dictionary_senses → dictionary_translations`, но эти таблицы не создаются в Stage 2.

## Stage 2: Auth и безопасность

- Используется Supabase Auth: email/password, подтверждение email, logout и восстановление пароля.
- SSR-сессия хранится в cookies; используются отдельные browser/server clients и Next.js 16 `proxy.ts`.
- Proxy обновляет сессию и может выполнять предварительный redirect, но не является единственной authorization-защитой.
- Безопасные проверки выполняются в DAL, Server Actions/Route Handlers и RLS рядом с данными.
- Роль хранится в `profiles.role` со значениями `user/admin`; пользователь не может повысить себе роль.
- Stage 2 включает Supabase foundation, Auth, profiles, language settings, personal sets, personal set cards, RLS и защиту admin.
- AI, shared dictionary implementation, SRS, real progress, payments/Premium, public sharing, marketplace, German/Polish UI rollout и dictionary moderation в Stage 2 не входят.
