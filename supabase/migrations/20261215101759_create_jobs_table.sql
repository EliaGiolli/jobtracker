-- Job postings saved by the users. Every row belongs to one user.

create type public.job_status as enum ('saved', 'applied', 'interview', 'offer', 'rejected');
create type public.work_mode as enum ('onsite', 'hybrid', 'remote');
-- The site the posting comes from. The app detects it from the url.
create type public.job_source as enum ('linkedin', 'indeed', 'other');

create table public.jobs (
  id uuid primary key default gen_random_uuid(),
  -- Filled in by the database, so the app never sends it.
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  title text not null,
  company text not null,
  url text,
  source public.job_source not null default 'other',
  status public.job_status not null default 'saved',
  is_favorite boolean not null default false,
  location text,
  work_mode public.work_mode,
  applied_at date,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  -- '\S': at least one character that is not a space.
  constraint jobs_title_valid check (title ~ '\S' and char_length(title) <= 200),
  constraint jobs_company_valid check (company ~ '\S' and char_length(company) <= 200),
  -- The app shows the url as a link: only http(s), so `javascript:` can never be stored.
  constraint jobs_url_valid check (url ~* '^https?://\S+$' and char_length(url) <= 2048),
  constraint jobs_location_valid check (location ~ '\S' and char_length(location) <= 200),
  constraint jobs_notes_valid check (char_length(notes) <= 10000)
);

-- Both start with user_id: the RLS policies filter on it, and so does every query.
create index jobs_user_id_created_at_idx on public.jobs (user_id, created_at desc);
create index jobs_user_id_status_idx on public.jobs (user_id, status);

-- Enabled together with the table: without policies nobody can read or write the rows.
alter table public.jobs enable row level security;

-- Generic, so that other tables can use it too.
create function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger jobs_set_updated_at
before update on public.jobs
for each row
execute function public.set_updated_at();
