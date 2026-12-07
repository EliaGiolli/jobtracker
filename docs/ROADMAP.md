# Roadmap

One PR = one milestone. One task = one commit, and the task title is the commit message.
Each PR ticks its own tasks when it is merged. 🧪 marks tasks that ship with a first `*.spec.ts`.

Rules for every commit: `npm run format:check`, `npm run lint`, `npm run test:ci` and `npm run build` must pass (plus `npm run db:test` when `supabase/` changes).

## Milestone 0: Foundations

### PR 1: tooling and Claude Code setup

- [x] `chore: remove SSR and hydration`
- [x] `chore: add angular-eslint with strict and template a11y rules`
- [x] `test: configure vitest coverage and ci script`
- [x] `docs: add CLAUDE.md`
- [x] `chore: add Claude Code project settings and hooks`
- [x] `chore: add Angular CLI MCP server`
- [x] `chore: add official Angular and Supabase agent skills`
- [x] `docs: add README skeleton`
- [x] `docs: add roadmap`

**Done when** lint, tests and build pass locally and `/mcp` shows `angular-cli` connected.

### PR 2: CI pipeline and repository rules

- [x] `ci: add quality job`
- [x] `ci: add dependabot configuration`
- [x] `chore: add pull request template`
- [x] `chore: add vercel config`
- [x] `ci: add Vercel preview deployment for pull requests`
- [x] `ci: add production deployment on main`
- [x] Manual: Vercel project and `VERCEL_*` secrets, then a ruleset on `main` (rebase merge, required checks), CodeQL, secret scanning and push protection

**Done when** the PR has green checks and a preview link, and after merge the welcome page is live in production.

### PR 3: Material theme, design tokens and app shell

- [ ] `build: add Angular Material and CDK`
- [ ] `style: add custom M3 theme with light and dark color scheme`
- [ ] `style: add Tailwind layout layer mapped to Material tokens`
- [ ] `style: add status and category color tokens`
- [ ] `build: add NgRx Signals and ngrx-toolkit`
- [ ] `feat(shared): add withLocalStorage store feature` 🧪
- [ ] `feat(core): add ThemeStore` 🧪
- [ ] `feat(layout): add responsive shell with sidenav and header`
- [ ] `feat: add route skeleton and placeholder pages`
- [ ] `feat(shared): add page-header, empty-state and skeleton components` 🧪

**Done when** the deployed app has the shell, the chosen theme survives a refresh, and navigation works on mobile and desktop.

## Milestone 1: Authentication

### PR 4: Supabase foundation

- [ ] `build: add Supabase CLI and database scripts`
- [ ] `feat(core): add Supabase client and environments`
- [ ] `feat(core): add Supabase error mapping` 🧪
- [ ] `feat(core): add notifier and global error handler`
- [ ] `feat(shared): add withRequestStatus store feature` 🧪
- [ ] `chore: add Supabase MCP server for dev project`
- [ ] Manual: Supabase dev and prod projects, Site URL and redirect URLs

**Done when** `db:start` works locally and the app connects to the dev project.

### PR 5: authentication

- [ ] `docs: record forms approach in CLAUDE.md`
- [ ] `feat(auth): add auth api service`
- [ ] `feat(auth): add AuthStore` 🧪
- [ ] `feat(auth): add auth and guest guards` 🧪
- [ ] `feat(auth): add login page`
- [ ] `feat(auth): add register page`
- [ ] `feat(layout): add user menu with sign out`
- [ ] `feat(landing): add public landing page`
- [ ] `test(e2e): add Playwright setup and auth flow`
- [ ] `ci: add e2e job with local Supabase`

**Done when** an anonymous user cannot reach `/jobs`, the session survives a refresh, and the `e2e` job is green.

## Milestone 2: Job postings CRUD

### PR 6: jobs schema with row level security

- [ ] `feat(db): add jobs table with enums, constraints and indexes`
- [ ] `feat(db): add RLS policies for jobs`
- [ ] `test(db): add pgTAP tests for jobs RLS` 🧪
- [ ] `feat(db): add local seed with demo users and jobs`
- [ ] `chore(types): generate database types`
- [ ] `ci: add database job`
- [ ] `ci: apply migrations to dev and prod on main`

**Done when** the `database` job is green and migrations reach production on merge.

### PR 7: jobs data layer and store

- [ ] `feat(jobs): add job model and row mapper` 🧪
- [ ] `feat(jobs): add status metadata and source detection` 🧪
- [ ] `feat(jobs): add jobs api service`
- [ ] `feat(jobs): add JobsStore with entities and request status` 🧪
- [ ] `feat(jobs): add lazy jobs routes`

**Done when** the store loads the seed jobs in the local app.

### PR 8: jobs CRUD pages

- [ ] `feat(jobs): add job form component` 🧪
- [ ] `feat(jobs): add create and edit pages with unsaved changes guard` 🧪
- [ ] `feat(jobs): add status badge and job card` 🧪
- [ ] `feat(jobs): add jobs list page with loading and empty states`
- [ ] `feat(jobs): add job detail page with not-found handling`
- [ ] `feat(shared): add confirm dialog and delete flow`
- [ ] `test(e2e): add jobs CRUD flow and cross-user 404`

**Done when** CRUD works in production and another user's job URL returns 404.

## Milestone 3: Status, favorites, categories

### PR 9: status changes and favorites

- [ ] `feat(jobs): add optimistic status change with rollback` 🧪
- [ ] `feat(jobs): add optimistic favorite toggle` 🧪
- [ ] `feat(jobs): add status select menu to card and detail`
- [ ] `feat(jobs): add accessible favorite button`

**Done when** status and favorite persist after a refresh, and a simulated error rolls back with a snackbar.

### PR 10: categories schema

- [ ] `feat(db): add tag groups, tags and job tags tables`
- [ ] `feat(db): add ownership-checked RLS policies for categories`
- [ ] `test(db): add pgTAP tests for categories RLS` 🧪
- [ ] `chore: extend seed with categories and regenerate types`

**Done when** the `database` job is green with the new tests.

### PR 11: categories store and management UI

- [ ] `feat(shared): add slugify util` 🧪
- [ ] `feat(categories): add categories api service`
- [ ] `feat(categories): add CategoriesStore with named entity collections` 🧪
- [ ] `feat(shared): add category chip and color token picker` 🧪
- [ ] `feat(categories): add create and edit category dialog`
- [ ] `feat(categories): add manage categories dialog`

**Done when** a category can be created, edited, reordered and deleted, and everything persists.

### PR 12: tags on jobs

- [ ] `feat(jobs): load and save job tags in api` 🧪
- [ ] `feat(jobs): add tag input with autocomplete and inline creation` 🧪
- [ ] `feat(jobs): add one tag input per category to job form`
- [ ] `feat(jobs): show category chips on card and detail`
- [ ] `test(e2e): add category tagging flow`

**Done when** tags per category persist after a refresh, including in production.

## Milestone 4: Filters and dashboard

### PR 13: URL-driven filters

- [ ] `feat(jobs): add filter model and system filters`
- [ ] `feat(jobs): add filter url parser and serializer` 🧪
- [ ] `feat(jobs): add jobs filters store feature` 🧪
- [ ] `feat(jobs): sync filters between url and store`
- [ ] `feat(jobs): add debounced search field`

**Done when** editing the query params by hand filters the list.

### PR 14: filter bar UI

- [ ] `feat(jobs): add filter bar layout with add and clear actions`
- [ ] `feat(jobs): add add-filter menu`
- [ ] `feat(jobs): add filter value panel with overlay and bottom sheet`
- [ ] `feat(jobs): add filter chip with edit and remove` 🧪
- [ ] `feat(jobs): add filter empty states and result announcements`
- [ ] `test(e2e): add shareable url and keyboard-only filter flow`

**Done when** a copied URL reproduces the same view and the bar works with the keyboard alone.

### PR 15: dashboard overview

- [ ] `feat(dashboard): add stat card component`
- [ ] `feat(dashboard): add status counts and latest jobs` 🧪
- [ ] `feat(dashboard): add first-run empty state`

**Done when** the dashboard matches the data and links to the filtered list.

## Milestone 5: Portfolio polish

### PR 16: portfolio polish

- [ ] `fix: responsive pass for list, form and filter bar`
- [ ] `fix(a11y): resolve axe findings and verify token contrast in both themes`
- [ ] `test: raise coverage thresholds for stores and utils`
- [ ] `chore: add demo account script with fake data`
- [ ] `chore: review Supabase auth rate limits and email confirmation for production`
- [ ] `docs: complete README with screenshots, architecture and CI badges`

**Done when** the public demo works with the demo user and the README is ready for a CV.

## After the MVP

Each item becomes one or more PRs, detailed when we get there.

- Selective hiring process: interview stages and status history with a timeline on the detail page
- Saved searches or pinned filters
- Admin role (custom access token hook, role guard, admin area)
- Kanban board with CDK drag and drop
- Charts
- Password reset, OAuth, Realtime, import from a link
