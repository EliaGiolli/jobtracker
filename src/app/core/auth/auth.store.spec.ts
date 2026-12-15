import { TestBed } from '@angular/core/testing';
import { Subject } from 'rxjs';
import { AppError } from '../errors/app-error';
import { AuthApi, AuthUser } from './auth.api';
import { AuthStore } from './auth.store';

const CREDENTIALS = { email: 'ada@example.com', password: 'correct-horse' };
const USER: AuthUser = { id: 'user-1', email: CREDENTIALS.email };

describe('AuthStore', () => {
  function setup() {
    const api = {
      user$: new Subject<AuthUser | null>(),
      signIn: vi.fn<AuthApi['signIn']>(),
      signUp: vi.fn<AuthApi['signUp']>(),
      signOut: vi.fn<AuthApi['signOut']>(),
    };
    TestBed.configureTestingModule({ providers: [{ provide: AuthApi, useValue: api }] });
    return { api, store: TestBed.inject(AuthStore) };
  }

  it('knows who the user is only after the session has been restored', () => {
    const { api, store } = setup();
    expect(store.isSessionRestored()).toBe(false);
    expect(store.isAuthenticated()).toBe(false);

    api.user$.next(USER);
    expect(store.isSessionRestored()).toBe(true);
    expect(store.isAuthenticated()).toBe(true);
    expect(store.user()).toEqual(USER);

    api.user$.next(null);
    expect(store.isSessionRestored()).toBe(true);
    expect(store.isAuthenticated()).toBe(false);
  });

  it('tracks the sign-in request', async () => {
    const { api, store } = setup();
    api.signIn.mockResolvedValue();

    const signIn = store.signIn(CREDENTIALS);
    expect(store.isPending()).toBe(true);

    await signIn;
    expect(store.isFulfilled()).toBe(true);
    expect(api.signIn).toHaveBeenCalledExactlyOnceWith(CREDENTIALS);
  });

  it('exposes a failed sign-in as state instead of throwing', async () => {
    const { api, store } = setup();
    api.signIn.mockRejectedValue(new AppError('auth', 'Wrong email or password.'));

    await store.signIn(CREDENTIALS);

    expect(store.error()).toEqual({ kind: 'auth', message: 'Wrong email or password.' });
  });

  it('returns the result of a sign-up, or null when it fails', async () => {
    const { api, store } = setup();

    api.signUp.mockResolvedValueOnce('confirmation-required');
    expect(await store.signUp(CREDENTIALS)).toBe('confirmation-required');
    expect(store.error()).toBeNull();

    api.signUp.mockRejectedValueOnce(new AppError('rate-limit', 'Too many attempts.'));
    expect(await store.signUp(CREDENTIALS)).toBeNull();
    expect(store.error()?.kind).toBe('rate-limit');
  });
});
