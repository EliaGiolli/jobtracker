-- Two layers decide who can use a table: grants (which roles reach it at all) and
-- row level security (which rows they see). Both are needed.

-- Start from zero: depending on the project settings, new tables may come with default grants.
revoke all on table public.jobs from anon, authenticated;
grant select, insert, update, delete on table public.jobs to authenticated;

-- Signed-in users work only with their own rows; `anon` has no grants and no policies.
-- `(select auth.uid())` runs once per query instead of once per row.
create policy "Users can view their own jobs"
on public.jobs for select
to authenticated
using (user_id = (select auth.uid()));

create policy "Users can create their own jobs"
on public.jobs for insert
to authenticated
with check (user_id = (select auth.uid()));

-- `using` picks the rows that can change, `with check` stops giving them to someone else.
create policy "Users can update their own jobs"
on public.jobs for update
to authenticated
using (user_id = (select auth.uid()))
with check (user_id = (select auth.uid()));

create policy "Users can delete their own jobs"
on public.jobs for delete
to authenticated
using (user_id = (select auth.uid()));
