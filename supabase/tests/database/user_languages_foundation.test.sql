begin;

create extension if not exists pgtap with schema extensions;

select plan(30);

insert into auth.users (id, email)
values
  (
    '20000000-0000-4000-8000-000000000001',
    'lexora-stage-2-4-user-a@example.invalid'
  ),
  (
    '20000000-0000-4000-8000-000000000002',
    'lexora-stage-2-4-user-b@example.invalid'
  );

set local role authenticated;
set local request.jwt.claim.sub = '20000000-0000-4000-8000-000000000001';
set local request.jwt.claim.role = 'authenticated';

select lives_ok(
  $$select public.enable_learning_language('es')$$,
  'first learning language can be enabled'
);

select results_eq(
  $$select language_code, is_active from public.user_languages$$,
  $$values ('es'::text, true)$$,
  'first enabled language becomes active'
);

select lives_ok(
  $$select public.enable_learning_language('en')$$,
  'second learning language can be enabled'
);

select is(
  (
    select is_active
    from public.user_languages
    where language_code = 'en'
  ),
  false,
  'second enabled language starts inactive'
);

select lives_ok(
  $$select public.enable_learning_language('en')$$,
  'repeated enable is safe'
);

select is(
  (select count(*) from public.user_languages),
  2::bigint,
  'repeated enable is idempotent'
);

select throws_ok(
  $$select public.enable_learning_language('de')$$,
  '22023',
  null,
  'disabled learning language de is rejected'
);

select throws_ok(
  $$select public.enable_learning_language('pl')$$,
  '22023',
  null,
  'disabled learning language pl is rejected'
);

select lives_ok(
  $$select public.set_active_learning_language('en')$$,
  'active learning language can be switched'
);

select results_eq(
  $$select language_code from public.user_languages where is_active = true$$,
  $$values ('en'::text)$$,
  'switch leaves exactly the selected language active'
);

select ok(
  (
    select updated_at > created_at
    from public.user_languages
    where language_code = 'en'
  ),
  'approved updated_at trigger is reused'
);

reset role;

select throws_ok(
  $$update public.user_languages set is_active = true where user_id = '20000000-0000-4000-8000-000000000001' and language_code = 'es'$$,
  '23505',
  null,
  'partial unique index prevents two active languages'
);

set local role authenticated;
set local request.jwt.claim.sub = '20000000-0000-4000-8000-000000000001';
set local request.jwt.claim.role = 'authenticated';

select lives_ok(
  $$select public.disable_learning_language('es')$$,
  'inactive learning language can be disabled'
);

select results_eq(
  $$select language_code, is_active from public.user_languages$$,
  $$values ('en'::text, true)$$,
  'disabling inactive language preserves current active language'
);

select lives_ok(
  $$select public.enable_learning_language('es')$$,
  'replacement candidate can be enabled again'
);

select lives_ok(
  $$select public.disable_learning_language('en')$$,
  'active learning language can be disabled'
);

select results_eq(
  $$select language_code, is_active from public.user_languages$$,
  $$values ('es'::text, true)$$,
  'disabling active language selects deterministic replacement'
);

select lives_ok(
  $$select public.disable_learning_language('es')$$,
  'last learning language can be disabled'
);

select is(
  (select count(*) from public.user_languages),
  0::bigint,
  'disabling last language leaves zero rows and zero active languages'
);

set local request.jwt.claim.sub = '20000000-0000-4000-8000-000000000002';

select lives_ok(
  $$select public.enable_learning_language('es')$$,
  'second user can enable a learning language'
);

set local request.jwt.claim.sub = '20000000-0000-4000-8000-000000000001';

select is(
  (select count(*) from public.user_languages),
  0::bigint,
  'user A cannot read user B learning languages'
);

select throws_ok(
  $$select public.set_active_learning_language('es')$$,
  'P0002',
  null,
  'user A cannot activate a language owned only by user B'
);

select lives_ok(
  $$select public.disable_learning_language('es')$$,
  'disable RPC cannot target another user and safely changes nothing'
);

set local request.jwt.claim.sub = '20000000-0000-4000-8000-000000000002';

select is(
  (select count(*) from public.user_languages where language_code = 'es'),
  1::bigint,
  'user B learning language remains after user A RPC calls'
);

set local request.jwt.claim.sub = '20000000-0000-4000-8000-000000000001';

select throws_ok(
  $$insert into public.user_languages (user_id, language_code) values ('20000000-0000-4000-8000-000000000001', 'en')$$,
  '42501',
  null,
  'authenticated user cannot insert directly'
);

select throws_ok(
  $$update public.user_languages set is_active = false where user_id = '20000000-0000-4000-8000-000000000002'$$,
  '42501',
  null,
  'authenticated user cannot update directly'
);

select throws_ok(
  $$delete from public.user_languages where user_id = '20000000-0000-4000-8000-000000000002'$$,
  '42501',
  null,
  'authenticated user cannot delete directly'
);

set local request.jwt.claim.sub = '';

select throws_ok(
  $$select public.enable_learning_language('es')$$,
  '28000',
  null,
  'RPC rejects authenticated role without auth.uid()'
);

reset role;
set local role anon;

select throws_ok(
  $$select * from public.user_languages$$,
  '42501',
  null,
  'anon cannot read user languages'
);

select throws_ok(
  $$select public.enable_learning_language('es')$$,
  '42501',
  null,
  'anon cannot execute mutation RPC'
);

select * from finish(true);

rollback;
