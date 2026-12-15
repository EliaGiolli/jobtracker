-- Who can do what with the rows of `jobs`. Everything is rolled back at the end.
begin;
create extension if not exists pgtap with schema extensions;
select plan(12);

insert into auth.users (id, email)
values
  ('a11ce000-0000-4000-8000-000000000001', 'alice@rls.test'),
  ('b0b00000-0000-4000-8000-000000000002', 'bob@rls.test');

insert into public.jobs (id, user_id, title, company)
values
  ('a11ce000-0000-4000-8000-00000000000a', 'a11ce000-0000-4000-8000-000000000001', 'Alice job', 'Acme'),
  ('b0b00000-0000-4000-8000-00000000000b', 'b0b00000-0000-4000-8000-000000000002', 'Bob job', 'Acme');

-- Visitor without a session
set local role anon;

select throws_ok(
  'select * from public.jobs',
  '42501', null,
  'a visitor cannot read jobs'
);
select throws_ok(
  $$insert into public.jobs (user_id, title, company)
    values ('a11ce000-0000-4000-8000-000000000001', 'Fake', 'Acme')$$,
  '42501', null,
  'a visitor cannot create jobs'
);

-- Alice, with her own jobs
set local role authenticated;
set local request.jwt.claim.sub = 'a11ce000-0000-4000-8000-000000000001';

select results_eq(
  'select title from public.jobs',
  array['Alice job'],
  'a user reads only their own jobs'
);
select results_eq(
  $$insert into public.jobs (title, company) values ('New job', 'Acme') returning user_id$$,
  array['a11ce000-0000-4000-8000-000000000001'::uuid],
  'a user creates a job, and the database sets the owner'
);
select results_eq(
  $$update public.jobs set title = 'New title' where title = 'New job' returning title$$,
  array['New title'],
  'a user updates their own job'
);
select results_eq(
  $$delete from public.jobs where title = 'New title' returning title$$,
  array['New title'],
  'a user deletes their own job'
);

-- Alice, against Bob
select throws_ok(
  $$insert into public.jobs (user_id, title, company)
    values ('b0b00000-0000-4000-8000-000000000002', 'Fake', 'Acme')$$,
  '42501', null,
  'a user cannot create a job for someone else'
);
select throws_ok(
  $$update public.jobs set user_id = 'b0b00000-0000-4000-8000-000000000002'$$,
  '42501', null,
  'a user cannot give their job to someone else'
);
select throws_ok(
  'truncate public.jobs',
  '42501', null,
  'a user cannot empty the table: truncate ignores row level security'
);

-- The next two statements have no `where` and no `returning` on purpose. With them Postgres also
-- applies the select policy, which would hide a mistake in the update or delete policy.
-- The result is read as the admin, who sees every row.
update public.jobs set title = 'Hacked';
reset role;
select results_eq(
  $$select title from public.jobs where id = 'b0b00000-0000-4000-8000-00000000000b'$$,
  array['Bob job'],
  'a user cannot update the jobs of someone else'
);

set local role authenticated;
delete from public.jobs;
reset role;
select results_eq(
  $$select title from public.jobs where id = 'b0b00000-0000-4000-8000-00000000000b'$$,
  array['Bob job'],
  'a user cannot delete the jobs of someone else'
);
select is_empty(
  $$select 1 from public.jobs where id = 'a11ce000-0000-4000-8000-00000000000a'$$,
  'the delete above did run: the job of its author is gone'
);

select * from finish();
rollback;
