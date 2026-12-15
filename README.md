<div align="center">

# JobTracker

**Save job postings, follow each application from first look to offer, and filter everything with your own categories.**

[![CI](https://img.shields.io/github/actions/workflow/status/EliaGiolli/jobtracker/ci.yml?branch=main&style=for-the-badge&logo=githubactions&logoColor=white&label=CI)](https://github.com/EliaGiolli/jobtracker/actions/workflows/ci.yml)
[![Live demo](https://img.shields.io/badge/Live_demo-online-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://jobtracker-three-ashen.vercel.app)
![Angular](https://img.shields.io/badge/Angular-22-DD0031?style=for-the-badge&logo=angular&logoColor=white)
![NgRx Signal Store](https://img.shields.io/badge/NgRx-Signal_Store-BA2BD2?style=for-the-badge&logo=ngrx&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-Postgres-3FCF8E?style=for-the-badge&logo=supabase&logoColor=white)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/landing-dark.png">
  <img src="docs/images/landing-light.png" alt="JobTracker home page: the headline, two buttons to create an account or sign in, and three cards with the main features" width="860">
</picture>

[Features](#-features) · [Quick start](#-quick-start) · [Architecture](#-architecture) · [Database](#-database) · [Testing](#-testing) · [CI/CD](#-cicd) · [Roadmap](#-roadmap)

</div>

> [!NOTE]
> **Work in progress.** A portfolio project, built in public to learn **NgRx Signal Store** and **Angular Material** on something real. The foundations and authentication are live; job postings are being built now, one pull request at a time.

## ✨ Features

|     | Feature                                                                                              | Status                        |
| --- | ---------------------------------------------------------------------------------------------------- | ----------------------------- |
| 🔐  | Sign up, sign in and sign out, with a session that survives a refresh and stays in sync between tabs | ✅ Live                       |
| 🚦  | Protected pages that bring you back to the address you asked for after signing in                    | ✅ Live                       |
| 🌗  | Light, dark and system theme, remembered on the device, with a high contrast variant                 | ✅ Live                       |
| 📱  | Responsive layout: the navigation is fixed on wide screens and a drawer on small ones                | ✅ Live                       |
| 💬  | Readable error messages, never raw technical ones                                                    | ✅ Live                       |
| 💼  | Create, edit and delete job postings                                                                 | 🚧 Database ready, pages next |
| 📈  | Follow the status: Saved, Applied, Interview, Offer, Rejected                                        | 📅 Planned                    |
| ⭐  | Favorites                                                                                            | 📅 Planned                    |
| 🎨  | Your own categories, with colors                                                                     | 📅 Planned                    |
| 🔎  | Search and filters stored in the URL, so every view can be bookmarked and shared                     | 📅 Planned                    |
| 📊  | Dashboard with counts by status and the latest postings                                              | 📅 Planned                    |

## 🧰 Tech stack

| Layer           | Tools                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Notes                                                                            |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| **Framework**   | ![Angular 22](https://img.shields.io/badge/Angular-22-DD0031?style=flat-square&logo=angular&logoColor=white) ![TypeScript strict](https://img.shields.io/badge/TypeScript-strict-3178C6?style=flat-square&logo=typescript&logoColor=white)                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Standalone components, signals, zoneless, `OnPush`, Signal Forms                 |
| **State**       | ![NgRx Signal Store](https://img.shields.io/badge/NgRx-Signal_Store-BA2BD2?style=flat-square&logo=ngrx&logoColor=white) ![RxJS 7](https://img.shields.io/badge/RxJS-7-B7178C?style=flat-square&logo=reactivex&logoColor=white)                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Small stores made of reusable features, visible in Redux DevTools                |
| **UI**          | ![Angular Material M3](https://img.shields.io/badge/Angular_Material-M3-3F51B5?style=flat-square&logo=materialdesign&logoColor=white) ![Sass SCSS](https://img.shields.io/badge/Sass-SCSS-CC6699?style=flat-square&logo=sass&logoColor=white)                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Material 3 theme and design tokens, no utility CSS framework                     |
| **Backend**     | ![Supabase Auth + API](https://img.shields.io/badge/Supabase-Auth_%2B_API-3FCF8E?style=flat-square&logo=supabase&logoColor=white) ![PostgreSQL 17](https://img.shields.io/badge/PostgreSQL-17-4169E1?style=flat-square&logo=postgresql&logoColor=white)                                                                                                                                                                                                                                                                                                                                                                                                                                                 | No custom server: the browser talks to Supabase, the database enforces the rules |
| **Testing**     | ![Vitest unit](https://img.shields.io/badge/Vitest-unit-6E9F18?style=flat-square&logo=vitest&logoColor=white) ![Playwright e2e](https://img.shields.io/badge/Playwright-e2e-2EAD33?style=flat-square&logo=data%3Aimage%2Fsvg%2Bxml%3Bbase64%2CPHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI%2BPHBhdGggZmlsbD0iI2ZmZiIgZmlsbC1ydWxlPSJldmVub2RkIiBkPSJNMyA0cTkgNCAxOCAwdjdjMCA2LTQgMTAtOSAxMFMzIDE3IDMgMTF6TTYgMTBxMi0yIDQgMC0yIDItNCAwek0xNCAxMHEyLTIgNCAwLTIgMi00IDB6TTcuNTAwIDE0cTQuNTAwIDUgOSAwLTQuNTAwIDItOSAweiIvPjwvc3ZnPg%3D%3D&logoColor=white) ![pgTAP RLS](https://img.shields.io/badge/pgTAP-RLS-4169E1?style=flat-square&logo=postgresql&logoColor=white) | Unit, end-to-end and database tests                                              |
| **Quality**     | ![ESLint strict](https://img.shields.io/badge/ESLint-strict-4B32C3?style=flat-square&logo=eslint&logoColor=white) ![Prettier format](https://img.shields.io/badge/Prettier-format-C596C7?style=flat-square&logo=prettier&logoColor=white)                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Strict TypeScript and template accessibility rules                               |
| **Delivery**    | ![GitHub Actions CI/CD](https://img.shields.io/badge/GitHub_Actions-CI/CD-2088FF?style=flat-square&logo=githubactions&logoColor=white) ![Vercel hosting](https://img.shields.io/badge/Vercel-hosting-000000?style=flat-square&logo=vercel&logoColor=white) ![Dependabot updates](https://img.shields.io/badge/Dependabot-updates-025E8C?style=flat-square&logo=dependabot&logoColor=white)                                                                                                                                                                                                                                                                                                              | Preview for every pull request, deploy on merge                                  |
| **Local tools** | ![Node.js 24 LTS](https://img.shields.io/badge/Node.js-24_LTS-5FA04E?style=flat-square&logo=nodedotjs&logoColor=white) ![Docker local stack](https://img.shields.io/badge/Docker-local_stack-2496ED?style=flat-square&logo=docker&logoColor=white) ![Claude Code pair](https://img.shields.io/badge/Claude_Code-pair-D97757?style=flat-square&logo=claude&logoColor=white)                                                                                                                                                                                                                                                                                                                              | Same Node version and same database in development and CI                        |

## ⚡ Quick start

You need [Node.js 24 LTS](https://nodejs.org), npm and [Docker](https://docs.docker.com/get-started/get-docker/) for the local database. The Supabase CLI is a dev dependency, so there is nothing else to install.

```bash
git clone https://github.com/EliaGiolli/jobtracker.git
cd jobtracker
npm install
npm run db:start                     # local Supabase, with the schema and demo data
npm run start:local                  # http://localhost:4200, on the local database
```

Sign in with a demo user. The password is `password123` for both, and they exist only in the local database:

| User                | What you find                                              |
| ------------------- | ---------------------------------------------------------- |
| `alice@example.com` | Jobs in every status, work mode and source                 |
| `bob@example.com`   | Two jobs, to check that users cannot see each other's data |

### Environments

| Environment     | Database                            | Used by                                                    |
| --------------- | ----------------------------------- | ---------------------------------------------------------- |
| **Local**       | Supabase in Docker                  | `npm run start:local`, end-to-end tests, CI                |
| **Development** | Supabase cloud, development project | `npm start`, pull request previews                         |
| **Production**  | Supabase cloud, production project  | The [live site](https://jobtracker-three-ashen.vercel.app) |

`npm start` needs no Docker, but it uses the author's development project, where a new account must be confirmed by email. To work on your own copy, the local stack is the simplest choice.

<details>
<summary><b>📜 All the scripts</b></summary>

<br>

| Command               | What it does                                                    |
| --------------------- | --------------------------------------------------------------- |
| `npm start`           | Dev server on the development project                           |
| `npm run start:local` | Dev server on the local database, with the demo users           |
| `npm run build`       | Production build                                                |
| `npm run lint`        | ESLint, with strict TypeScript and template accessibility rules |
| `npm run format`      | Format with Prettier (`format:check` only verifies)             |
| `npm test`            | Vitest in watch mode                                            |
| `npm run test:ci`     | Single run with coverage                                        |
| `npm run e2e`         | Playwright tests, needs the local database                      |
| `npm run db:start`    | Start Postgres, Auth, API and Studio (http://localhost:54323)   |
| `npm run db:stop`     | Stop the containers, data is kept                               |
| `npm run db:status`   | Local URLs and keys                                             |
| `npm run db:reset`    | Recreate the database from migrations and seed                  |
| `npm run db:lint`     | Supabase checks on functions, security and performance          |
| `npm run db:test`     | pgTAP tests                                                     |
| `npm run db:types`    | Regenerate the TypeScript types after a migration               |

</details>

## 📐 Architecture

A static single-page app that runs only in the browser, with no server rendering. Each layer knows only the one below it:

```mermaid
flowchart TB
  subgraph Browser
    direction TB
    Page["Pages and components"] -- "call methods" --> Store["Signal Stores"]
    Store -. "signals" .-> Page
    Store --> Api["*.api.ts services"]
    Api --> Client["Supabase client"]
  end
  subgraph Supabase
    Auth["Auth"]
    DB[("Postgres + row level security")]
  end
  Client -- "sign in, sign up" --> Auth
  Client -- "queries with the user token" --> DB
```

- **Only `*.api.ts` services talk to Supabase.** Stores call the services, components use only stores. Tests replace the client with a fake through one injection token.
- **The URL will be the source of truth for filters,** so a copied link reproduces the same view.
- **Every page is lazy loaded,** and the production build fails if the initial bundle goes over its budget.
- **Errors are translated in one place.** `toAppError` turns any Supabase error into a `kind` for the code and a `message` for the user. Expected errors are shown where they happen; a global handler reports the others in a snackbar.

### Routes

| Path                  | Page                       | Access                                        |
| --------------------- | -------------------------- | --------------------------------------------- |
| `/`                   | Home                       | Visitors, signed-in users go to the dashboard |
| `/login`, `/register` | Sign in, create an account | Visitors, signed-in users go to the dashboard |
| `/dashboard`          | Overview                   | Signed-in users                               |
| `/jobs`               | Job postings               | Signed-in users                               |
| anything else         | Page not found             | Everyone                                      |

<details>
<summary><b>📁 Project structure</b></summary>

<br>

```
src/
  app/
    app.ts, app.config.ts, app.routes.ts
    core/                     singletons used at startup, grouped by area
      auth/                   AuthApi, AuthStore, route guards
      errors/                 toAppError (readable errors), Notifier, GlobalErrorHandler
      layout/                 shell (top app bar, theme menu, navigation drawer), user menu, 404 page
      supabase/               SUPABASE_CLIENT injection token, generated database types
      theme/                  ThemeStore
    shared/                   reusable, no domain logic
      store/                  withLocalStorage and withRequestStatus store features
      ui/                     page-header, empty-state, skeleton
    features/                 one folder per feature
      auth/pages/             login, register
      dashboard/pages/
      jobs/pages/
      landing/                public home page
  environments/               Supabase URL and publishable key per build configuration
  styles/                     Sass partials
    _theme-colors.scss        brand palettes, generated by the Material schematic
    _layout.scss              spacing scale and page margin
    _breakpoints.scss         Material 3 window size classes, bp.up() mixin
    _color-tokens.scss        status and category colors
  styles.scss                 global styles: the M3 theme, included once
e2e/                          Playwright tests
supabase/
  migrations/                 the database schema, one SQL file per change
  tests/                      pgTAP tests for the access rules
  seed.sql                    demo data for the local database
  config.jsonc                local stack configuration
docs/                         roadmap and images
.github/                      CI workflow, Dependabot, pull request template
.claude/                      Claude Code settings, hook and skills
```

Inside a feature, files are split by type: `data/` (the api service that talks to Supabase), `store/`, `pages/` and `components/`. Every page and component has its own folder. Something used by one feature stays there; it moves to `shared/` when a second feature needs it.

</details>

## 🧠 State management

State lives in **NgRx Signal Store**, with no root store and no classic NgRx (actions, reducers, effects): each store is an injectable service built from small features.

```ts
export const ThemeStore = signalStore(
  { providedIn: 'root' },
  withDevtools('theme'), // Redux DevTools
  withState(initialState), // { theme: 'system' }
  withLocalStorage('theme', isThemeState), // restore + persist
  withMethods((store) => ({
    setTheme(theme: Theme): void {
      patchState(store, { theme });
    },
  })),
  withHooks({
    onInit(store) {
      const root = inject(DOCUMENT).documentElement;
      watchState(store, ({ theme }) => {
        root.style.setProperty('color-scheme', COLOR_SCHEMES[theme]);
      });
    },
  }),
);
```

| Piece                            | What it does                                                                                                                                              |
| -------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ThemeStore`                     | Holds the theme choice. A hook writes it to `color-scheme` on `<html>`, so every Material token switches at once                                          |
| `AuthStore`                      | Holds the signed-in user. It follows one stream from Supabase Auth, so sign in, sign out and changes made in other tabs all arrive the same way           |
| `withLocalStorage(key, isValid)` | Reusable feature: restores the saved state only if the type guard accepts it, then saves every change                                                     |
| `withRequestStatus()`            | Reusable feature: tracks a request as one value (`idle`, `pending`, `fulfilled` or an error), so impossible states like "loading and failed" cannot exist |

**Coming next:** a jobs store with `@ngrx/signals/entities`, then a categories store.

## 🔐 Authentication

Email and password, through Supabase Auth.

- **No wrong redirects at startup.** Until the saved session has been read, the app knows that it does not know who the user is. The route guards wait for the answer, so a signed-in user never sees the login page by mistake.
- **Back where you were going.** A visitor who opens a protected page goes to `/login?returnUrl=…` and returns there after signing in.
- **No stale pages.** When the session ends, in this tab or in another one, the app opens the login page. Signing out closes the session of this browser only.
- **Email confirmation is supported,** including a clear notice for links that have expired.
- **Guards are only for the user experience.** The real protection is in the database.

## 🐘 Database

Postgres on Supabase. The schema lives in SQL migrations ([`supabase/migrations`](supabase/migrations)), applied to the cloud by the [pipeline](#-cicd) and never changed by hand from the dashboard.

```mermaid
erDiagram
  USERS ||--o{ JOBS : owns
  USERS {
    uuid id PK
    text email
  }
  JOBS {
    uuid id PK
    uuid user_id FK
    text title
    text company
    text url
    job_source source "linkedin, indeed, other"
    job_status status "saved, applied, interview, offer, rejected"
    boolean is_favorite
    text location
    work_mode work_mode "onsite, hybrid, remote"
    date applied_at
    text notes
    timestamptz created_at
    timestamptz updated_at
  }
```

- **Authorization is in the database.** Explicit grants decide which roles can reach a table, and row level security policies decide which rows. A signed-in user works only with their own jobs; a visitor has no access at all.
- **Validated twice.** Forms check the data for the user, and the database checks it again with enums, `not null` and `check` constraints. For example, a job link must start with `http(s)://`, so a `javascript:` link can never be stored.
- **Access rules are tested.** [pgTAP tests](supabase/tests) act as a visitor and as two different users, and try to read, change, steal and delete each other's jobs.
- **Typed from the schema.** `npm run db:types` generates the TypeScript types, so a wrong column, a missing required field or an unknown status is a compile error.

## 🎨 Design and accessibility

- **Angular Material 3 theme** built from the brand indigo (primary) and amber (tertiary), with Roboto. Light and dark come from one theme through CSS `color-scheme` and `light-dark()`.
- **Tokens, never hex values.** Components read Material's `--mat-sys-*` tokens. The app adds its own for spacing (`--app-space-1` … `--app-space-8`) and for status and category colors, which follow Material's roles (`--app-status-offer`, `--app-status-offer-container`, `--app-status-offer-on-container`).
- **Mobile first,** on the Material 3 window size classes: `@include bp.up(medium | expanded | large | extra-large)`.
- **Accessible by default.** Visible focus ring, full keyboard support, labels on every field and icon button, and a high contrast variant that follows `prefers-contrast: more`. Submitting an invalid form moves the focus to the first error.
- **Checked by the linter.** The angular-eslint accessibility rules run on every template.

## 🧪 Testing

| Level          | Tool       | What it covers                                                         | Run it            |
| -------------- | ---------- | ---------------------------------------------------------------------- | ----------------- |
| **Unit**       | Vitest     | Stores, store features, guards, error mapping, components with logic   | `npm run test:ci` |
| **Database**   | pgTAP      | Who can read and write each row                                        | `npm run db:test` |
| **End-to-end** | Playwright | The whole authentication flow in a real browser, on the local database | `npm run e2e`     |

```bash
npx ng test --no-watch --include=src/app/app.spec.ts   # a single spec
npx playwright install chromium                        # once, before the first e2e run
```

Database and end-to-end tests run only on the local Supabase, so they never touch the cloud projects.

## 🚀 CI/CD

One GitHub Actions workflow, [`ci.yml`](.github/workflows/ci.yml), runs on every pull request and on every push to `main`:

```mermaid
flowchart LR
  Change([Pull request or push to main]) --> quality
  Change --> database
  Change --> e2e
  quality -- "pull request" --> preview[Vercel preview]
  quality -- "push to main" --> dev[Migrate development]
  database -- "push to main" --> dev
  e2e -- "push to main" --> dev
  dev --> prod[Migrate production] --> deploy[Deploy the site]
```

| Job                   | What it does                                                                                                                                 |
| --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `quality`             | Format check, lint, unit tests with coverage, production build, `npm audit` (high and above)                                                 |
| `database`            | Applies every migration from zero on a local Supabase, then runs `db:lint`, the pgTAP tests and a check that the generated types are current |
| `e2e`                 | Starts Supabase in the runner and runs the Playwright tests; keeps the report when they fail                                                 |
| `preview`             | On pull requests from this repository: deploys a Vercel preview and comments the link                                                        |
| `migrate-development` | On `main`, only after the three checks pass: applies the new migrations to the development database                                          |
| `migrate-production`  | Then the same on the production database                                                                                                     |
| `deploy`              | Last, deploys the site to production on Vercel                                                                                               |

- **Only the pipeline deploys.** Vercel's own Git deployments are turned off in [`vercel.json`](vercel.json), so code that fails the checks never goes live.
- **The database goes first.** New migrations reach development, then production, then the site that needs them goes live. If one fails, everything after it stops and the current site stays online. Every migration is compatible with the version already deployed.
- **Previews never touch production data.** They are production builds that use the development Supabase project.
- **Tests need no secrets:** they use a throwaway Supabase inside the runner.
- **The Vercel CLI is not a project dependency.** The deploy jobs install a pinned version, which keeps its large dependency tree out of the app and out of `npm audit`.
- A newer push to a pull request cancels the outdated run; runs on `main` wait for each other and are never skipped.

## 🔒 Security

The repository is public, so the rules are written down here:

- **Row level security on every table.** The Supabase public key ships in the browser bundle by design, and grants nothing by itself. The `service_role` key is never used in the frontend.
- **Protected `main`.** A ruleset requires a pull request and a green `quality` check before merging, allows only rebase merges (linear history, one commit per roadmap task), and blocks force pushes and branch deletion. Nobody can bypass it, the owner included.
- **Least-privilege workflows.** The workflow token is read-only by default; only the `preview` job may write, to comment on pull requests.
- **Secrets stay out of the code.** The Vercel and Supabase tokens live in GitHub Actions secrets. Each Supabase token reaches one project only, with the few permissions that migrations need, and there are no database passwords to store. Pull requests from forks and from Dependabot do not receive them, so their preview job is skipped. Local `.env` files are gitignored.
- **Secret scanning with push protection.** GitHub blocks a push that contains a known token format.
- **CodeQL** scans the TypeScript code and the workflows on every pull request, on `main` and once a week.
- **Dependabot** ([`dependabot.yml`](.github/dependabot.yml)) opens grouped update pull requests: npm weekly, GitHub Actions monthly. Angular majors are done by hand with `ng update`, which also runs the code migrations.

## 🤖 How I use AI

I build this with [Claude Code](https://claude.com/claude-code), with a human in the loop:

- **Plan first.** The architecture and the roadmap are written before the code. Claude works on one task at a time.
- **One task = one commit.** After each commit Claude stops and reports what changed and how it was checked. I review it and give the go-ahead for the next one. Commits carry a `Co-Authored-By` trailer.
- **Guardrails in the repo.** [CLAUDE.md](CLAUDE.md) holds the architecture and conventions. `.claude/settings.json` limits what Claude can run, and a hook formats and lints every file it edits.
- **Up-to-date knowledge.** The Angular CLI MCP server, the Supabase MCP server (read-only, development project only) and the official Angular and Supabase agent skills (in `.claude/skills/`) keep the generated code aligned with current APIs.
- **Same checks as any contributor.** Every commit must pass format, lint, tests and build.

## 🧭 Roadmap

One pull request per milestone step, one commit per task. The full checklist is in [docs/ROADMAP.md](docs/ROADMAP.md).

| Milestone                            | Pull requests                                                                                                                                | Status                  |
| ------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------- |
| **0. Foundations**                   | 1. Tooling and Claude Code setup<br>2. CI pipeline and repository rules<br>3. Material theme and app shell                                   | ✅ Done                 |
| **1. Authentication**                | 4. Supabase foundation<br>5. Authentication                                                                                                  | ✅ Done                 |
| **2. Job postings**                  | 6. Jobs schema with row level security<br>7. Jobs data layer and store<br>8. Jobs pages: list, detail, create, edit, delete                  | 🚧 PR 6 done, PR 7 next |
| **3. Status, favorites, categories** | 9. Status changes and favorites, with optimistic updates<br>10. Categories schema<br>11. Categories store and management<br>12. Tags on jobs | 📅 Planned              |
| **4. Filters and dashboard**         | 13. URL-driven filters<br>14. Filter bar<br>15. Dashboard                                                                                    | 📅 Planned              |
| **5. Portfolio polish**              | 16. Responsive and accessibility pass, coverage, demo account, final README                                                                  | 📅 Planned              |

After the MVP: interview stages with a timeline, saved searches, an admin role, a Kanban board, charts, password reset and OAuth.

---

<div align="center">

Built by [Elia Giolli](https://github.com/EliaGiolli) with Angular, NgRx and Supabase

</div>
