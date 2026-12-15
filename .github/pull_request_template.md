## Summary

<!-- What changes and why. -->

**Roadmap milestone:** <!-- e.g. PR 3: Material theme, design tokens and app shell -->

## Checklist

Tick what applies and delete the sections that do not.

### Always

- [ ] `format:check`, `lint`, `test:ci` and `build` pass locally
- [ ] Important new files ship with a `*.spec.ts`
- [ ] The tasks of this PR are ticked in `docs/ROADMAP.md`

### UI changes

- [ ] Checked in the browser, in light and dark mode
- [ ] Works with the keyboard alone, with visible focus
- [ ] Every field has a label and every icon button has an `aria-label` and a tooltip
- [ ] Screenshots added below

### Database changes

- [ ] Schema changes are migration files in `supabase/migrations`
- [ ] The migration is compatible with the frontend already deployed
- [ ] If it removes or renames something: the site that stopped using it is already live
- [ ] New tables have RLS enabled, with tests

## Screenshots
