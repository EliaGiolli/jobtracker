// The dev project. Replaces environment.ts in the development configuration (`ng serve`, `ng test`)
// and in the preview one (pull request previews), so only the deployed site uses production data.
export const environment = {
  production: false,
  supabaseUrl: 'https://vmvvxywawjquoflbonvw.supabase.co',
  supabasePublishableKey: 'sb_publishable_AZY0nV8V3muqgDMrCWlKlQ_lT0bGO1R',
};
