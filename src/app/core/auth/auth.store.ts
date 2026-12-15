import { computed, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { withDevtools } from '@angular-architects/ngrx-toolkit';
import {
  patchState,
  signalStore,
  withComputed,
  withHooks,
  withMethods,
  withState,
} from '@ngrx/signals';
import {
  setError,
  setFulfilled,
  setPending,
  withRequestStatus,
} from '../../shared/store/with-request-status';
import { AuthApi, AuthUser, Credentials, SignUpResult } from './auth.api';

interface AuthState {
  user: AuthUser | null;
  /** False until the saved session has been read: before that, `user` is null but not known. */
  isSessionRestored: boolean;
}

const initialState: AuthState = {
  user: null,
  isSessionRestored: false,
};

/**
 * Who is signed in. `signIn` and `signUp` never throw: the request status tells how they went.
 * They do not set `user` either: it only follows `AuthApi.user$`, which emits before they resolve.
 */
export const AuthStore = signalStore(
  { providedIn: 'root' },
  withDevtools('auth'),
  withState(initialState),
  withRequestStatus(),
  withComputed(({ user }) => ({
    isAuthenticated: computed(() => user() !== null),
  })),
  withMethods((store, api = inject(AuthApi)) => ({
    async signIn(credentials: Credentials): Promise<void> {
      patchState(store, setPending());
      try {
        await api.signIn(credentials);
        patchState(store, setFulfilled());
      } catch (error) {
        patchState(store, setError(error));
      }
    },

    /** Returns null when it fails: read `error` for the reason. */
    async signUp(credentials: Credentials): Promise<SignUpResult | null> {
      patchState(store, setPending());
      try {
        const result = await api.signUp(credentials);
        patchState(store, setFulfilled());
        return result;
      } catch (error) {
        patchState(store, setError(error));
        return null;
      }
    },

    signOut(): Promise<void> {
      return api.signOut();
    },
  })),
  withHooks({
    onInit(store) {
      inject(AuthApi)
        .user$.pipe(takeUntilDestroyed())
        .subscribe((user) => patchState(store, { user, isSessionRestored: true }));
    },
  }),
);
