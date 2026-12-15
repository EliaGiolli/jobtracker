import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { ReplaySubject } from 'rxjs';
import { AuthApi, AuthUser } from './auth.api';
import { authGuard, guestGuard } from './auth.guards';

const USER: AuthUser = { id: 'user-1', email: 'ada@example.com' };

@Component({ template: '', changeDetection: ChangeDetectionStrategy.OnPush })
class Page {}

describe('auth guards', () => {
  let user$: ReplaySubject<AuthUser | null>;
  let router: Router;
  let harness: RouterTestingHarness;

  beforeEach(async () => {
    user$ = new ReplaySubject(1);
    TestBed.configureTestingModule({
      providers: [
        { provide: AuthApi, useValue: { user$ } },
        provideRouter([
          { path: 'jobs', component: Page, canActivate: [authGuard] },
          { path: 'login', component: Page, canActivate: [guestGuard] },
          { path: 'dashboard', component: Page },
        ]),
      ],
    });
    router = TestBed.inject(Router);
    harness = await RouterTestingHarness.create();
  });

  it('sends anonymous visitors to login and remembers the address, filters included', async () => {
    user$.next(null);

    await harness.navigateByUrl('/jobs?status=offer&q=angular');

    const url = router.parseUrl(router.url);
    expect(url.root.children['primary'].toString()).toBe('login');
    expect(url.queryParams).toEqual({ returnUrl: '/jobs?status=offer&q=angular' });
  });

  it('lets users in, and keeps them away from login', async () => {
    user$.next(USER);

    await harness.navigateByUrl('/jobs');
    expect(router.url).toBe('/jobs');

    await harness.navigateByUrl('/login');
    expect(router.url).toBe('/dashboard');
  });

  it('waits for the saved session before deciding', async () => {
    const navigation = harness.navigateByUrl('/jobs');
    // Without the wait, the visitor would already be on the login page here.
    await new Promise((resolve) => setTimeout(resolve));
    expect(router.url).toBe('/');

    user$.next(USER);
    await navigation;
    expect(router.url).toBe('/jobs');
  });
});
