# JobTracker

Save job postings, follow each application from first look to offer, and filter everything with your own categories.

![Angular](https://img.shields.io/badge/Angular-22-DD0031?style=for-the-badge&logo=angular&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![NgRx](https://img.shields.io/badge/NgRx-Signal_Store-BA2BD2?style=for-the-badge&logo=ngrx&logoColor=white)
![Angular Material](https://img.shields.io/badge/Angular-Material-3F51B5?style=for-the-badge&logo=angular&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-Postgres-3FCF8E?style=for-the-badge&logo=supabase&logoColor=white)
![Vitest](https://img.shields.io/badge/Vitest-tests-6E9F18?style=for-the-badge&logo=vitest&logoColor=white)
![Playwright](https://img.shields.io/badge/Playwright-e2e-2EAD33?style=for-the-badge)
![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-CI-2088FF?style=for-the-badge&logo=githubactions&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-deploy-000000?style=for-the-badge&logo=vercel&logoColor=white)

> **Status: work in progress.** Tooling, CI and deploy are in place; the app itself is built PR by PR (see the roadmap).
>
> **Live:** https://jobtracker-three-ashen.vercel.app

## Goal

A portfolio project, built to learn **NgRx Signal Store** and **Angular Material** on something real: a small app with authentication, a database with row level security, URL-driven filters, tests, CI and deploy.

MVP scope: sign up and log in, create/read/update/delete job postings, status tracking (Saved, Applied, Interview, Offer, Rejected), favorites, user-defined categories with colors, text search and filters stored in the URL, a dashboard, light and dark mode.

## How I use AI

I build this with [Claude Code](https://claude.com/claude-code), with a human in the loop:

- **Plan first.** The architecture and the roadmap are written before the code. Claude works on one task at a time.
- **One task = one commit.** After each commit Claude stops and reports what changed and how it was checked. I review it and give the go-ahead for the next one. Commits carry a `Co-Authored-By` trailer.
- **Guardrails in the repo.** [CLAUDE.md](CLAUDE.md) holds the architecture and conventions. `.claude/settings.json` limits what Claude can run, and a hook formats and lints every file it edits.
- **Up-to-date knowledge.** The Angular CLI MCP server and the official Angular and Supabase agent skills (in `.claude/skills/`) keep the generated code aligned with current APIs.
- **Same checks as any contributor.** Every commit must pass format, lint, tests and build.

## CI/CD

One GitHub Actions workflow, [`ci.yml`](.github/workflows/ci.yml), runs on every pull request and on every push to `main`:

| Job       | When                                        | What it does                                                                                                            |
| --------- | ------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `quality` | every pull request and every push to `main` | `npm ci`, format check, lint, unit tests with coverage (uploaded as an artifact), production build, `npm audit` (high+) |
| `preview` | pull requests from this repository          | after `quality` passes, deploys a Vercel preview and comments the link on the pull request                              |
| `deploy`  | push to `main` (after a merge)              | after `quality` passes, deploys to production on Vercel                                                                 |

- **Only the pipeline deploys.** Vercel's own Git deployments are turned off in [`vercel.json`](vercel.json), so code that fails the checks never goes live.
- **The Vercel CLI is not a project dependency.** The deploy jobs install a pinned version, which keeps its large dependency tree out of the app and out of `npm audit`.
- Node.js comes from [`.nvmrc`](.nvmrc), the same version for local work and CI.
- A newer push to a pull request cancels the outdated run; runs on `main` always finish.
- Database and end-to-end jobs join the pipeline with Supabase (PR 5 and PR 6).

## Repository security

The repository is public, so the rules are written down here:

- **Protected `main`.** A ruleset requires a pull request and a green `quality` check before merging, allows only rebase merges (linear history, one commit per roadmap task), and blocks force pushes and branch deletion. Nobody can bypass it, the owner included.
- **Least-privilege workflows.** The workflow token is read-only by default; only the `preview` job may write, to comment on pull requests.
- **Secrets stay out of the code.** The Vercel token and project IDs live in GitHub Actions secrets and are masked in logs. Pull requests from forks and from Dependabot do not receive them, so their preview job is skipped. Local `.env` files are gitignored.
- **Secret scanning with push protection.** GitHub blocks a push that contains a known token format.
- **CodeQL** (default setup) scans the TypeScript code and the GitHub Actions workflows on every pull request, on `main` and once a week.
- **Dependabot** ([`dependabot.yml`](.github/dependabot.yml)) opens grouped update pull requests: npm weekly, GitHub Actions monthly. Angular majors are done by hand with `ng update`, which also runs the code migrations.
- **Database access** (from PR 4): the Supabase public key ships in the browser bundle by design, so every table has row level security. The `service_role` key is never used in the frontend.

## Roadmap (MVP)

One PR per milestone, one commit per task. The full checklist is in [docs/ROADMAP.md](docs/ROADMAP.md).

| PR  | Title                              | Goal                                                                |
| --- | ---------------------------------- | ------------------------------------------------------------------- |
| 1   | Tooling and Claude Code setup      | ESLint, Prettier, Vitest coverage, CLAUDE.md, hooks, MCP and skills |
| 2   | CI pipeline and repository rules   | GitHub Actions, Dependabot, Vercel previews and production deploy   |
| 3   | Material theme and app shell       | M3 theme with dark mode, design tokens, responsive layout           |
| 4   | Supabase foundation                | Local Supabase, client, environments, generated types               |
| 5   | Authentication                     | Sign up, log in, log out, route guards, first e2e test              |
| 6   | Jobs schema with RLS               | Jobs table, row level security, pgTAP tests                         |
| 7   | Jobs data layer and store          | API service and Signal Store for jobs                               |
| 8   | Jobs CRUD pages                    | List, detail, create, edit and delete                               |
| 9   | Status changes and favorites       | Optimistic updates with rollback                                    |
| 10  | Categories schema                  | Tables and policies for user-defined categories and tags            |
| 11  | Categories store and management UI | Create, edit, reorder and delete categories                         |
| 12  | Tags on jobs                       | Assign category values to postings                                  |
| 13  | URL-driven filters                 | Filter logic with the URL as source of truth                        |
| 14  | Filter bar UI                      | Chips, "+ Filter" menu, keyboard accessible                         |
| 15  | Dashboard                          | Counts by status and latest postings                                |
| 16  | Portfolio polish                   | Coverage, demo user, final README                                   |

## Getting started

Requires Node.js 24 LTS and npm.

```bash
git clone https://github.com/EliaGiolli/jobtracker.git
cd jobtracker
npm install
npm start          # dev server at http://localhost:4200
```

### Tests and checks

```bash
npm test           # Vitest in watch mode
npm run test:ci    # single run with coverage
npm run lint       # angular-eslint
npm run format     # Prettier (use format:check to only verify)
npm run build      # production build
```

Run a single spec:

```bash
npx ng test --no-watch --include=src/app/app.spec.ts
```
