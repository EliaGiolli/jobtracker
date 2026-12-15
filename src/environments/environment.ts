// Production build: the deployed site.
// These values ship in the browser bundle, so only public ones belong here: row level security
// protects the data. Never add a Supabase secret key.
export const environment = {
  production: true,
  supabaseUrl: 'https://bomffgehmpnvzhgtzziq.supabase.co',
  supabasePublishableKey: 'sb_publishable_HwYNp3_3LZWEQqbm8mS1kQ_NdLjGQs-',
};
