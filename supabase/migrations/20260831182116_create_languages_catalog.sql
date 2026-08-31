create table if not exists public.languages (
  code text primary key,
  native_name text not null,
  english_name text not null,
  interface_enabled boolean not null default false,
  base_enabled boolean not null default false,
  learning_enabled boolean not null default false,
  detection_enabled boolean not null default false,
  sort_order smallint not null default 0,
  created_at timestamptz not null default now(),
  constraint languages_code_format_check check (
    code = lower(code)
    and code ~ '^[a-z]{2,3}(-[a-z0-9]{2,8})*$'
  )
);

insert into public.languages (
  code,
  native_name,
  english_name,
  interface_enabled,
  base_enabled,
  learning_enabled,
  detection_enabled,
  sort_order
)
values
  ('ru', 'Русский', 'Russian', true, true, false, true, 10),
  ('uk', 'Українська', 'Ukrainian', true, true, false, true, 20),
  ('es', 'Español', 'Spanish', false, false, true, true, 30),
  ('en', 'English', 'English', false, false, true, true, 40),
  ('de', 'Deutsch', 'German', false, false, false, false, 50),
  ('pl', 'Polski', 'Polish', false, false, false, false, 60)
on conflict (code) do update
set
  native_name = excluded.native_name,
  english_name = excluded.english_name,
  interface_enabled = excluded.interface_enabled,
  base_enabled = excluded.base_enabled,
  learning_enabled = excluded.learning_enabled,
  detection_enabled = excluded.detection_enabled,
  sort_order = excluded.sort_order;

alter table public.languages enable row level security;

revoke all on table public.languages from anon, authenticated;
grant select on table public.languages to anon, authenticated;

drop policy if exists "Languages are readable by everyone"
on public.languages;

create policy "Languages are readable by everyone"
on public.languages
for select
to anon, authenticated
using (true);
