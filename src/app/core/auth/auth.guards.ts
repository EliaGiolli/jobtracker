import { inject } from '@angular/core';
import { toObservable } from '@angular/core/rxjs-interop';
import { CanActivateFn, GuardResult, MaybeAsync, Router } from '@angular/router';
import { filter, map, take } from 'rxjs';
import { AuthStore } from './auth.store';

// Guards only decide which page to show: what a user can read or change is enforced by RLS.

/**
 * For pages that need a user. Anonymous visitors go to the login page, which finds the address
 * they asked for in `returnUrl`.
 */
export const authGuard: CanActivateFn = (_route, state) => {
  const router = inject(Router);
  return whenSessionRestored(
    (isAuthenticated) =>
      isAuthenticated ||
      router.createUrlTree(['/login'], { queryParams: { returnUrl: state.url } }),
  );
};

/** For the home page, login and register: users who are already signed in go to the dashboard. */
export const guestGuard: CanActivateFn = () => {
  const router = inject(Router);
  return whenSessionRestored(
    (isAuthenticated) => !isAuthenticated || router.createUrlTree(['/dashboard']),
  );
};

/** Waits until it is known whether there is a user: only the first navigation has to. */
function whenSessionRestored(
  decide: (isAuthenticated: boolean) => GuardResult,
): MaybeAsync<GuardResult> {
  const { isAuthenticated, isSessionRestored } = inject(AuthStore);
  if (isSessionRestored()) return decide(isAuthenticated());

  return toObservable(isSessionRestored).pipe(
    filter(Boolean),
    take(1),
    map(() => decide(isAuthenticated())),
  );
}
