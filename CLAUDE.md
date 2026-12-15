# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

# JobTracker

Job application tracker built to learn **NgRx Signal Store** and **Angular Material**. Portfolio project, junior level.
Users save job postings, track their status, mark favorites, and filter them with user-defined categories.

**Language: everything is in English** (code, comments, commits, docs, UI text).

## Stack

| Layer     | Choice                                                                                        |
| --------- | --------------------------------------------------------------------------------------------- |
| Framework | Angular 22, standalone, zoneless, OnPush, strict TypeScript, Node 24 LTS                      |
| State     | `@ngrx/signals` (+ entities, `rxMethod`), `@angular-architects/ngrx-toolkit` (`withDevtools`) |
| UI        | `@angular/material` + `@angular/cdk` (M3 theme); SCSS for theme and layout, no Tailwind       |
| Forms     | Signal Forms (`@angular/forms/signals`)                                                       |
| Backend   | Supabase: Postgres + Auth + RLS (local CLI + Docker; cloud for dev and prod)                  |
| Tests     | Vitest through the built-in Angular `unit-test` builder; one Playwright flow                  |
| Deploy    | Vercel (static SPA), driven from GitHub Actions                                               |

The app runs **in the browser only**: no SSR, no hydration.

## Commands

| Command                | What it does                                          |
| ---------------------- | ----------------------------------------------------- |
| `npm start`            | Dev server on the dev cloud project                   |
| `npm run start:local`  | Dev server on the local Supabase stack (demo users)   |
| `npm run build`        | Production build                                      |
| `npm run lint`         | angular-eslint (strict TS + template accessibility)   |
| `npm run format`       | Prettier write                                        |
| `npm run format:check` | Prettier check (used in CI)                           |
| `npm test`             | Vitest in watch mode (`ng test`)                      |
| `npm run test:ci`      | Single run with v8 coverage (`text-summary` + `lcov`) |
| `npm run e2e`          | Playwright tests (needs the local Supabase stack)     |
| `npm run db:start`     | Local Supabase stack (needs Docker running)           |
| `npm run db:stop`      | Stop the stack, data is kept                          |
| `npm run db:status`    | Local URLs and keys                                   |
| `npm run db:reset`     | Recreate the local database from migrations and seed  |
| `npm run db:lint`      | Supabase checks: functions, security, performance     |
| `npm run db:test`      | pgTAP tests in `supabase/tests`                       |
| `npm run db:types`     | Regenerate `database.types.ts` from the database      |

Run a single spec or test (Angular `unit-test` builder flags, not raw Vitest):

```bash
npx ng test --no-watch --include=src/app/app.spec.ts   # one file
npx ng test --no-watch --filter="^App"                  # by suite/test name regex
```

Use the built-in Angular and Vitest tooling. Do **not** add the Analog.js Vite/Vitest plugin: it causes conflicts here.

## Architecture rules

1. Only `*.api.ts` services talk to Supabase. Stores call the apis. Components use only stores.
2. **Real authorization is RLS.** The Supabase public key ships in the bundle, so every table has RLS on and policies filter on `user_id = (select auth.uid())`. Guards are UX only.
3. Validate twice: in the form (UX) and with `CHECK` / `NOT NULL` constraints in the database.
4. **The URL is the source of truth for filters.** Controls write query params, the page reads them (`withComponentInputBinding`) and passes them to the store.
5. Filtering happens on the client with `withComputed`.
6. No classic NgRx (actions, reducers, effects) and no Supabase Realtime in the MVP.

## Folder structure

```
src/app/
  app.ts, app.config.ts, app.routes.ts
  core/       singletons used at startup, grouped by area (store + api + guard together)
              auth/, theme/, errors/, supabase/, layout/
  shared/     reusable, no domain logic: store/, ui/, pipes/, utils/, directives/
  features/   one folder per feature; inside, split by type (data/, store/, pages/, components/)
src/environments/  Supabase URL and publishable key: environment.ts (production build),
              environment.development.ts (`ng serve`, `ng test`, pull request previews), environment.e2e.ts (local Supabase)
e2e/          Playwright tests: one `*.spec.ts` per flow
src/styles/   Sass partials, on the include path (`@use 'breakpoints'`): _theme-colors (generated
              palettes, do not edit), _layout (spacing), _breakpoints, _color-tokens
src/styles.scss  the only place that includes `mat.theme`
```

Reuse what already exists before writing something new:

- `shared/store/with-local-storage.ts`: `withLocalStorage(key, isValid)` restores the state on init (only if the type guard accepts it) and saves every change.
- `shared/store/with-request-status.ts`: `withRequestStatus()` adds `requestStatus`, `isPending`, `isFulfilled` and `error` (`{ kind, message }`). Update it with `setPending()`, `setFulfilled()` and `setError(error)` inside `patchState`.
- `shared/ui/`: `app-page-header` (h1 + description + actions slot), `app-empty-state` (icon, heading, message, action slot), `app-skeleton` (loading lines, `aria-hidden`).
- `core/theme/theme.store.ts`: `ThemeStore` (`system | light | dark`), persisted, writes `color-scheme` on `<html>`.
- `core/supabase/supabase-client.ts`: `SUPABASE_CLIENT` token. `*.api.ts` services use `inject(SUPABASE_CLIENT)`; tests provide a fake. The client is typed with `database.types.ts`, generated by `npm run db:types`: run it after every migration, never edit the file.
- `core/auth/auth.store.ts`: `AuthStore` has `user`, `isAuthenticated`, `signIn`, `signUp`, `signOut` and the request status. Before `isSessionRestored` is true, `user` is null only because it is not known yet. `AuthApi` (`auth.api.ts`) is used only by this store.
- `core/auth/auth.guards.ts`: `authGuard` for pages that need a user (redirects to `/login?returnUrl=…`), `guestGuard` for the home page, login and register (redirects to `/dashboard`). Both wait for the saved session.
- `core/errors/app-error.ts`: `toAppError(error)` turns any Supabase error into an `AppError` (`kind` for code, `message` safe to show). In `*.api.ts`: `if (error) throw toAppError(error);`.
- `core/errors/notifier.ts`: `Notifier` shows snackbars: `success(message)` closes by itself, `error(message)` stays until dismissed. `GlobalErrorHandler` sends it every uncaught error; handle expected errors where they happen.
- `core/layout/`: `Shell` (toolbar, theme menu, responsive sidenav), `UserMenu` (email, sign out) and `NotFoundPage`. The shell shows navigation and user menu only to signed-in users, and opens `/login` when the session ends. New top-level pages need a route in `app.routes.ts` and, if they belong in the menu, an entry in `NAV_ITEMS` in `shell/shell.ts`.

- Something used by one feature stays in that feature; move it to `shared/` when a second feature uses it.
- Create folders only when they contain something.
- Every page and component has its own folder with all the files that belong only to it (`auth/pages/login/`, `core/layout/shell/`). What siblings share stays in the parent folder. A feature with UI only, like `landing/`, holds the component folders directly, without `pages/` and `components/`.
- No `interceptors/` (supabase-js uses `fetch`, not `HttpClient`). One `utils/` folder, no `helpers/`.
- Signal Store has no root store: each store is an injectable service. `providedIn: 'root'` for global stores, component or route `providers` for local ones. Every store uses `withDevtools('name')`.
- File names follow the Angular 22 CLI (no `.component` suffix: `bar-baz.ts`, `bar-baz.html`). Stores are `*.store.ts`, apis are `*.api.ts`.

## Code conventions

- Standalone components only, `ChangeDetectionStrategy.OnPush`, zoneless (no `zone.js`).
- `inject()` instead of constructor injection. `input()` / `output()` / `model()` instead of decorators.
- Signals for state; `computed` for derived values. Use `rxMethod` only for async flows in stores.
- Built-in control flow (`@if`, `@for`, `@switch`), never `*ngIf` / `*ngFor`.
- No `any`. Prefer `unknown` and narrowing.
- Material for components and behavior; layout (flex, grid, spacing, breakpoints) in SCSS. Colors and typography come from `--mat-sys-*` tokens, never hex values. Do not override Material's internal selectors: use `mat.*-overrides()` mixins.
- Styles are SCSS. The theme (`mat.theme`) is included once, in the global styles: component stylesheets only read `var(--mat-sys-*)` and never include theme mixins.
- Spacing uses `var(--app-space-1)` … `var(--app-space-8)` (4dp grid, rem) and `var(--app-page-margin)`. Media queries are mobile first through `@use 'breakpoints' as bp;` and `@include bp.up(medium | expanded | large | extra-large)` (Material 3 window size classes), never hand-written widths.
- Category colors are token names (`cat-1` … `cat-8`), never hex. Status colors are semantic and separate. Both follow Material's roles: `--app-<name>`, `--app-<name>-container`, `--app-<name>-on-container` (e.g. `--app-status-offer-container`, `--app-cat-3-on-container`), defined in `src/styles/_color-tokens.scss`.
- Accessibility is required: every field has a label, visible focus, full keyboard support, contrast ≥ 4.5:1 in light and dark. Icon buttons need `aria-label` and `matTooltip`.
- Conventional Commits, in English. One roadmap task = one commit. Branches are `<type>/<name>`.

## Forms

Every form uses **Signal Forms** (`@angular/forms/signals`), which Material supports natively. No `ReactiveFormsModule`, no `ngModel`.

- The model is a `signal` with a defined value for every field (`''`, never `null` or `undefined`). `form(model, schema, { submission })` builds the form.
- Validation rules live in the schema, each with its own `message`. The template only prints `field().errors()`; rules such as `required` set the native attribute and Material's asterisk, so never repeat them in the template.
- Bind with `<form [formRoot]="f">` and `<input matInput [formField]="f.email" />`. Show field errors in `<mat-error>`: Material reveals them once the field is touched and links them to the input.
- Submit through `submission.action`, which is `async`: it awaits the store method and returns the store's `error()` as `{ kind, message }`, or nothing on success. Add `fieldTree` to attach the error to one field; without it, it belongs to the form and is shown in an element with `role="alert"`.
- `submission.onInvalid` moves focus to the first invalid field: `field().errorSummary()[0]?.fieldTree().focusBoundControl()`.
- Do not disable the submit button when the form is invalid: submitting is what reveals the errors. A second submit while one is running is already ignored.

## Tests

- When a task creates an important file (store, store feature, utility, guard, component with logic), the same commit adds a `*.spec.ts` with 2–4 tests on the main behavior.
- Coverage thresholds are raised only in the polish PR.
- End-to-end tests run against **local** Supabase only, on port 4300 with the `e2e` build configuration. Find elements by role and label, and create new data with unique names: the database keeps what earlier runs left.

## Supabase rules

- **Never** use the `service_role` key in the frontend.
- The CLI is v3: commands target the **local** stack by default, and the config is `supabase/config.jsonc` (not `config.toml`).
- Schema changes only through migration files in `supabase/migrations` (`supabase migration new`). No changes through the dashboard. After a merge the CI applies them to dev, then to prod, then deploys the site.
- Migrations must stay compatible with the frontend already deployed (expand, deploy, contract). Never ship a destructive migration together with the code that requires it, and merge it only when the site that stopped using the old schema is already live (the last `deploy` on `main` is green).
- Secrets live in `.env` (gitignored): only CLI secrets such as `SUPABASE_ACCESS_TOKEN`. The Supabase URL and public key live in `environment*.ts`. Do not read `.env*`.
- Never run `supabase db push`, `supabase link`, or anything with `--remote` (or the deprecated `--linked`, `--project-ref`, `--db-url`). The `supabase` MCP server in `.mcp.json` is read-only and points to the **dev** project only.

## Sources of truth, in order

1. Angular CLI MCP server (`ng mcp`) for Angular APIs and best practices.
2. Context7 (`ctx7`) for any other library or framework documentation.
3. Supabase MCP server for database questions.

Do not rely on memory for API details: Angular 22, NgRx and Material change often.

## Definition of done

A task is done only when all of these pass locally:

1. `npm run format:check`
2. `npm run lint`
3. `npm run test:ci`
4. `npm run build`
5. For UI changes: checked in the browser with Playwright (including keyboard and dark mode).

Every commit must be green so history stays bisectable. After each commit, stop and report: what changed, how it was verified, problems or decisions.
