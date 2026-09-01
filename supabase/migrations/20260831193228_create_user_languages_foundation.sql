create table public.user_languages (
  user_id uuid not null
    references public.profiles(id) on delete cascade,
  language_code text not null
    references public.languages(code) on delete restrict,
  is_active boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (user_id, language_code)
);

create unique index user_languages_one_active_per_user_idx
on public.user_languages (user_id)
where is_active = true;

create trigger user_languages_set_updated_at
before update on public.user_languages
for each row
execute function public.set_updated_at();

alter table public.user_languages enable row level security;

revoke all on table public.user_languages from anon, authenticated;
grant select on table public.user_languages to authenticated;

create policy "Users can read their own learning languages"
on public.user_languages
for select
to authenticated
using ((select auth.uid()) = user_id);

create or replace function public.enable_learning_language(language_code text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  current_user_id uuid := (select auth.uid());
  should_be_active boolean;
begin
  if current_user_id is null then
    raise exception using
      errcode = '28000',
      message = 'Authentication is required';
  end if;

  perform 1
  from public.profiles
  where public.profiles.id = current_user_id
  for update;

  if not found then
    raise exception using
      errcode = 'P0002',
      message = 'Profile not found';
  end if;

  if not exists (
    select 1
    from public.languages
    where public.languages.code = $1
      and public.languages.learning_enabled = true
  ) then
    raise exception using
      errcode = '22023',
      message = 'Language is not enabled for learning';
  end if;

  select not exists (
    select 1
    from public.user_languages
    where public.user_languages.user_id = current_user_id
      and public.user_languages.is_active = true
  )
  into should_be_active;

  insert into public.user_languages (user_id, language_code, is_active)
  values (current_user_id, $1, should_be_active)
  on conflict (user_id, language_code) do nothing;

  if should_be_active then
    update public.user_languages
    set is_active = true
    where public.user_languages.user_id = current_user_id
      and public.user_languages.language_code = $1
      and public.user_languages.is_active = false;
  end if;
end;
$$;

create or replace function public.set_active_learning_language(language_code text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  current_user_id uuid := (select auth.uid());
begin
  if current_user_id is null then
    raise exception using
      errcode = '28000',
      message = 'Authentication is required';
  end if;

  perform 1
  from public.profiles
  where public.profiles.id = current_user_id
  for update;

  if not found then
    raise exception using
      errcode = 'P0002',
      message = 'Profile not found';
  end if;

  if not exists (
    select 1
    from public.user_languages
    where public.user_languages.user_id = current_user_id
      and public.user_languages.language_code = $1
  ) then
    raise exception using
      errcode = 'P0002',
      message = 'Learning language is not enabled';
  end if;

  update public.user_languages
  set is_active = false
  where public.user_languages.user_id = current_user_id
    and public.user_languages.is_active = true;

  update public.user_languages
  set is_active = true
  where public.user_languages.user_id = current_user_id
    and public.user_languages.language_code = $1;
end;
$$;

create or replace function public.disable_learning_language(language_code text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  current_user_id uuid := (select auth.uid());
  removed_was_active boolean;
  replacement_language_code text;
begin
  if current_user_id is null then
    raise exception using
      errcode = '28000',
      message = 'Authentication is required';
  end if;

  perform 1
  from public.profiles
  where public.profiles.id = current_user_id
  for update;

  if not found then
    raise exception using
      errcode = 'P0002',
      message = 'Profile not found';
  end if;

  delete from public.user_languages
  where public.user_languages.user_id = current_user_id
    and public.user_languages.language_code = $1
  returning public.user_languages.is_active
  into removed_was_active;

  if not found or not removed_was_active then
    return;
  end if;

  select public.user_languages.language_code
  into replacement_language_code
  from public.user_languages
  join public.languages
    on public.languages.code = public.user_languages.language_code
  where public.user_languages.user_id = current_user_id
  order by
    public.user_languages.created_at asc,
    public.languages.sort_order asc,
    public.user_languages.language_code asc
  limit 1;

  if found then
    update public.user_languages
    set is_active = true
    where public.user_languages.user_id = current_user_id
      and public.user_languages.language_code = replacement_language_code;
  end if;
end;
$$;

revoke all on function public.enable_learning_language(text)
from public, anon, authenticated;
revoke all on function public.set_active_learning_language(text)
from public, anon, authenticated;
revoke all on function public.disable_learning_language(text)
from public, anon, authenticated;

grant execute on function public.enable_learning_language(text)
to authenticated;
grant execute on function public.set_active_learning_language(text)
to authenticated;
grant execute on function public.disable_learning_language(text)
to authenticated;
