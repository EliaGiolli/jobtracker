// Production build: the deployed site and the pull request previews.
// These values ship in the browser bundle, so only public ones belong here: row level security
// protects the data. Never add a Supabase secret key.
export const environment = {
  production: true,
  // TODO: point to the production project before authentication ships (PR 5). For now it is dev.
  supabaseUrl: 'https://vmvvxywawjquoflbonvw.supabase.co',
  supabasePublishableKey: 'sb_publishable_AZY0nV8V3muqgDMrCWlKlQ_lT0bGO1R',
};
