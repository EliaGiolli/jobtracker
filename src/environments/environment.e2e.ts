// Replaces environment.ts in the e2e configuration: the local Supabase stack (`npm run db:start`).
// The key is the default of the Supabase CLI, the same on every computer.
export const environment = {
  production: false,
  supabaseUrl: 'http://127.0.0.1:54321',
  supabasePublishableKey: 'sb_publishable_ACJWlzQHlZjBrEguHvfOxg_3BJgxAaH',
};
