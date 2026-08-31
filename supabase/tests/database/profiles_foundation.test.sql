begin;

create extension if not exists pgtap with schema extensions;

select plan(14);

insert into auth.users (id, email, raw_user_meta_data)
values
  (
    '10000000-0000-4000-8000-000000000001',
    'lexora-stage-2-3-owner@example.invalid',
    '{"role":"admin","display_name":"Untrusted metadata"}'::jsonb
  ),
  (
    '10000000-0000-4000-8000-000000000002',
    'lexora-stage-2-3-other@example.invalid',
    '{}'::jsonb
  );

select is(
  (select count(*) from public.profiles where id in (
    '10000000-0000-4000-8000-000000000001',
    '10000000-0000-4000-8000-000000000002'
  )),
  2::bigint,
  'auth.users trigger creates one profile per user'
);

select is(
  (select role from public.profiles where id = '10000000-0000-4000-8000-000000000001'),
  'user'::text,
  'profile role is always user and ignores metadata role'
);

select ok(
  (
    select interface_language_code is null and base_language_code is null
    from public.profiles
    where id = '10000000-0000-4000-8000-000000000001'
  ),
  'profile languages remain null before onboarding'
);

select is(
  (select display_name from public.profiles where id = '10000000-0000-4000-8000-000000000001'),
  null::text,
  'profile trigger ignores untrusted display name metadata'
);

set local role authenticated;
set local request.jwt.claim.sub = '10000000-0000-4000-8000-000000000001';
set local request.jwt.claim.role = 'authenticated';

select is(
  (select count(*) from public.profiles),
  1::bigint,
  'authenticated user can select only their own profile'
);

select is(
  (
    select count(*)
    from public.profiles
    where id = '10000000-0000-4000-8000-000000000002'
  ),
  0::bigint,
  'authenticated user cannot read another profile'
);

select lives_ok(
  $$update public.profiles set display_name = 'Owner Name' where id = '10000000-0000-4000-8000-000000000001'$$,
  'owner can update display_name'
);

select ok(
  (
    select updated_at > created_at
    from public.profiles
    where id = '10000000-0000-4000-8000-000000000001'
  ),
  'allowed update advances updated_at'
);

select results_eq(
  $$update public.profiles set display_name = 'Not allowed' where id = '10000000-0000-4000-8000-000000000002' returning id$$,
  $$select id from public.profiles where false$$,
  'authenticated user cannot update another profile'
);

select throws_ok(
  $$update public.profiles set role = 'admin' where id = '10000000-0000-4000-8000-000000000001'$$,
  '42501',
  null,
  'authenticated user cannot escalate role'
);

select throws_ok(
  $$update public.profiles set interface_language_code = 'ru' where id = '10000000-0000-4000-8000-000000000001'$$,
  '42501',
  null,
  'authenticated user cannot directly update language settings'
);

select throws_ok(
  $$insert into public.profiles (id) values ('10000000-0000-4000-8000-000000000003')$$,
  '42501',
  null,
  'authenticated user cannot manually insert a profile'
);

select throws_ok(
  $$delete from public.profiles where id = '10000000-0000-4000-8000-000000000001'$$,
  '42501',
  null,
  'authenticated user cannot manually delete a profile'
);

select throws_ok(
  $$update public.profiles set display_name = '  Padded  ' where id = '10000000-0000-4000-8000-000000000001'$$,
  '23514',
  null,
  'display_name must already be trimmed'
);

select * from finish(true);

rollback;
