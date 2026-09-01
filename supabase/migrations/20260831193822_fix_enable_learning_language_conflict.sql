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
  on conflict on constraint user_languages_pkey do nothing;

  if should_be_active then
    update public.user_languages
    set is_active = true
    where public.user_languages.user_id = current_user_id
      and public.user_languages.language_code = $1
      and public.user_languages.is_active = false;
  end if;
end;
$$;

revoke all on function public.enable_learning_language(text)
from public, anon, authenticated;

grant execute on function public.enable_learning_language(text)
to authenticated;
