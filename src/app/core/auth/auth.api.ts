import { DOCUMENT, inject, Service } from '@angular/core';
import { User } from '@supabase/supabase-js';
import { distinctUntilChanged, Observable } from 'rxjs';
import { toAppError } from '../errors/app-error';
import { SUPABASE_CLIENT } from '../supabase/supabase-client';

/** The part of the Supabase user the app needs. */
export interface AuthUser {
  id: string;
  email: string;
}

export interface Credentials {
  email: string;
  password: string;
}

/** With email confirmation on, a new user has no session until they open the link. */
export type SignUpResult = 'signed-in' | 'confirmation-required';

/** Talks to Supabase Auth. Every method throws an `AppError` when the request fails. */
@Service()
export class AuthApi {
  private readonly auth = inject(SUPABASE_CLIENT).auth;
  private readonly origin = inject(DOCUMENT).location.origin;

  /**
   * The signed-in user, or `null`. The first value always arrives, once the saved session has
   * been restored; then one for every change, including those made in other tabs.
   * This is the only source for the user: `signIn` and `signUp` resolve after it has emitted.
   */
  readonly user$: Observable<AuthUser | null> = new Observable<AuthUser | null>((subscriber) => {
    const { data } = this.auth.onAuthStateChange((_event, session) =>
      subscriber.next(session ? toAuthUser(session.user) : null),
    );
    return () => data.subscription.unsubscribe();
  }).pipe(
    // Supabase also emits when the token is refreshed or the tab gets focus: same user, no news.
    distinctUntilChanged((a, b) => a?.id === b?.id && a?.email === b?.email),
  );

  async signIn(credentials: Credentials): Promise<void> {
    const { error } = await this.auth.signInWithPassword(credentials);
    if (error) throw toAppError(error);
  }

  /**
   * With email confirmation on, Supabase answers `confirmation-required` for an address that is
   * already registered too, so that nobody can find out who has an account.
   */
  async signUp({ email, password }: Credentials): Promise<SignUpResult> {
    const { data, error } = await this.auth.signUp({
      email,
      password,
      // Where the confirmation link leads: back to this site, if it is an allowed redirect URL.
      options: { emailRedirectTo: this.origin },
    });
    if (error) throw toAppError(error);
    return data.session ? 'signed-in' : 'confirmation-required';
  }

  /** Signs out of this browser only: the Supabase default would close every session of the user. */
  async signOut(): Promise<void> {
    // The error is ignored on purpose. The local session is removed before the request, which only
    // revokes the refresh token: if it fails the user is signed out anyway.
    await this.auth.signOut({ scope: 'local' });
  }
}

function toAuthUser({ id, email }: User): AuthUser {
  return { id, email: email ?? '' };
}
