-- Demo data for the local database: loaded by `npm run db:start` (first time) and `npm run db:reset`.
-- Never loaded in the cloud projects. People, companies and links are made up.
--
--   alice@example.com / password123   jobs in every status, work mode and source
--   bob@example.com   / password123   two jobs, to check that users do not see each other's data

insert into auth.users (
  instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, created_at, updated_at,
  -- Supabase Auth cannot read these as null, and they have no default: sign in would fail.
  confirmation_token, recovery_token, email_change_token_new, email_change
)
select
  '00000000-0000-0000-0000-000000000000', id, 'authenticated', 'authenticated', email,
  extensions.crypt('password123', extensions.gen_salt('bf')), now(),
  '{"provider": "email", "providers": ["email"]}', '{}', now(), now(),
  '', '', '', ''
from (
  values
    ('00000000-0000-4000-8000-000000000001'::uuid, 'alice@example.com'),
    ('00000000-0000-4000-8000-000000000002'::uuid, 'bob@example.com')
) as demo (id, email);

-- The email sign-in method of each user, the same row that a normal registration creates.
insert into auth.identities (
  provider_id, user_id, provider, identity_data, last_sign_in_at, created_at, updated_at
)
select
  id::text, id, 'email',
  jsonb_build_object('sub', id::text, 'email', email, 'email_verified', true),
  now(), now(), now()
from auth.users
where email in ('alice@example.com', 'bob@example.com');

-- Dates are relative to today, so the list always looks recent.
insert into public.jobs (
  user_id, title, company, url, source, status, is_favorite, location, work_mode,
  applied_at, notes, created_at, updated_at
)
select
  users.id, title, company, url, source::public.job_source, status::public.job_status, is_favorite,
  location, work_mode::public.work_mode, current_date - applied_days_ago, notes,
  now() - saved_days_ago * interval '1 day', now() - saved_days_ago * interval '1 day'
from (
  values
    ('alice@example.com', 'Junior Frontend Developer', 'Nimbus Labs', 'https://www.linkedin.com/jobs/view/1000000001', 'linkedin', 'saved', true, 'Milan', 'hybrid', null, 'Angular and TypeScript. Update the CV before applying.', 1),
    ('alice@example.com', 'Angular Developer', 'Pixel Harbor', 'https://it.indeed.com/viewjob?jk=demo000000000001', 'indeed', 'saved', false, 'Turin', 'onsite', null, null, 2),
    -- Only the required fields.
    ('alice@example.com', 'Web Developer', 'Blue Fern Studio', null, 'other', 'saved', false, null, null, null, null, 4),
    ('alice@example.com', 'Frontend Engineer, Design System', 'Cobalt Works', 'https://www.linkedin.com/jobs/view/1000000002', 'linkedin', 'applied', true, 'Remote, Italy', 'remote', 4, 'Sent with a short cover letter.', 6),
    ('alice@example.com', 'Full Stack Developer', 'Tidal Systems', 'https://careers.example.com/jobs/full-stack-developer', 'other', 'applied', false, 'Bologna', 'hybrid', 8, null, 9),
    ('alice@example.com', 'UI Developer', 'Paper Crane', 'https://it.indeed.com/viewjob?jk=demo000000000002', 'indeed', 'applied', false, 'Rome', 'onsite', 11, null, 12),
    ('alice@example.com', 'Junior Software Engineer', 'Northwind Robotics', 'https://www.linkedin.com/jobs/view/1000000003', 'linkedin', 'interview', true, 'Milan', 'hybrid', 13, E'First call done.\nNext: technical interview, review signals and RxJS.', 15),
    ('alice@example.com', 'Frontend Developer', 'Lumen Health', 'https://careers.example.com/jobs/frontend-developer', 'other', 'interview', false, 'Berlin', 'remote', 16, 'Interview in English.', 18),
    ('alice@example.com', 'TypeScript Developer', 'Quiet Orbit', 'https://www.linkedin.com/jobs/view/1000000004', 'linkedin', 'offer', true, 'Remote, Europe', 'remote', 27, 'Offer received, answer by the end of the month.', 30),
    ('alice@example.com', 'Junior Web Developer', 'Granite & Co.', 'https://it.indeed.com/viewjob?jk=demo000000000003', 'indeed', 'rejected', false, 'Florence', 'onsite', 33, 'They were looking for more experience.', 35),
    -- A long title and company, to check the layout.
    ('alice@example.com', 'Junior Frontend Developer for the Customer Experience and Accessibility Platform Team (Angular, TypeScript, 12-month contract)', 'International Institute for Sustainable Software and Digital Services', 'https://careers.example.com/jobs/customer-experience-and-accessibility-platform', 'other', 'rejected', false, 'Reggio nell''Emilia', 'hybrid', 39, null, 42),
    ('bob@example.com', 'Backend Developer', 'Copper Lane', 'https://www.linkedin.com/jobs/view/1000000005', 'linkedin', 'saved', false, 'Naples', 'onsite', null, null, 3),
    ('bob@example.com', 'DevOps Engineer', 'Harbor Nine', 'https://careers.example.com/jobs/devops-engineer', 'other', 'applied', true, 'Remote, Italy', 'remote', 5, 'Private note of Bob: Alice must never see it.', 7)
) as demo (
  email, title, company, url, source, status, is_favorite, location, work_mode,
  applied_days_ago, notes, saved_days_ago
)
join auth.users on users.email = demo.email;
