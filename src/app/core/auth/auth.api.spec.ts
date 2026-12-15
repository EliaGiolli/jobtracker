import { DestroyRef } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { createClient } from '@supabase/supabase-js';
import { SUPABASE_CLIENT } from '../supabase/supabase-client';
import { AuthApi, AuthUser } from './auth.api';

const CREDENTIALS = { email: 'ada@example.com', password: 'correct-horse' };
const USER = { id: 'user-1', email: CREDENTIALS.email };
const SESSION = {
  access_token: 'access-token',
  refresh_token: 'refresh-token',
  token_type: 'bearer',
  expires_in: 3600,
  user: USER,
};

// The real Supabase client with a fake network, so the tests also cover how the library behaves.
describe('AuthApi', () => {
  const fetch = vi.fn<typeof globalThis.fetch>();
  let api: AuthApi;
  let users: (AuthUser | null)[];

  function respondWith(status: number, body: unknown): void {
    fetch.mockResolvedValueOnce(
      new Response(JSON.stringify(body), {
        status,
        // Like the real server: without the version header the client ignores the error code.
        headers: { 'content-type': 'application/json', 'x-supabase-api-version': '2024-01-01' },
      }),
    );
  }

  beforeEach(async () => {
    fetch.mockReset();
    const client = createClient('http://supabase.test', 'publishable-key', {
      auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
      global: { fetch },
    });
    TestBed.configureTestingModule({
      providers: [{ provide: SUPABASE_CLIENT, useValue: client }],
    });

    api = TestBed.inject(AuthApi);
    users = [];
    const subscription = api.user$.subscribe((user) => users.push(user));
    TestBed.inject(DestroyRef).onDestroy(() => subscription.unsubscribe());
    await vi.waitFor(() => expect(users).toEqual([null]));
  });

  it('emits the user before signIn resolves', async () => {
    respondWith(200, SESSION);

    await api.signIn(CREDENTIALS);

    expect(users).toEqual([null, USER]);
  });

  it('throws an AppError when the credentials are wrong', async () => {
    respondWith(400, { code: 'invalid_credentials', message: 'Invalid login credentials' });

    await expect(api.signIn(CREDENTIALS)).rejects.toMatchObject({
      name: 'AppError',
      message: 'Wrong email or password.',
    });
    expect(users).toEqual([null]);
  });

  it('tells whether a new user has to confirm the email address', async () => {
    respondWith(200, USER);
    expect(await api.signUp(CREDENTIALS)).toBe('confirmation-required');
    expect(users).toEqual([null]);

    respondWith(200, SESSION);
    expect(await api.signUp(CREDENTIALS)).toBe('signed-in');
    expect(users).toEqual([null, USER]);
  });

  it('signs out of this browser only, even when the server cannot be reached', async () => {
    respondWith(200, SESSION);
    await api.signIn(CREDENTIALS);
    fetch.mockRejectedValueOnce(new TypeError('Failed to fetch'));

    await api.signOut();

    expect(String(fetch.mock.lastCall?.[0])).toContain('/logout?scope=local');
    expect(users).toEqual([null, USER, null]);
  });
});
