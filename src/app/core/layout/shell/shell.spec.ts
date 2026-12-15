import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { MatMenuHarness } from '@angular/material/menu/testing';
import { provideRouter, Router } from '@angular/router';
import { BehaviorSubject } from 'rxjs';
import { AuthApi, AuthUser } from '../../auth/auth.api';
import { Shell } from './shell';

const USER: AuthUser = { id: 'user-1', email: 'ada@example.com' };
const ACCOUNT_BUTTON = '[aria-label^="Account"]';

@Component({ template: '', changeDetection: ChangeDetectionStrategy.OnPush })
class Page {}

describe('Shell', () => {
  let user$: BehaviorSubject<AuthUser | null>;
  let fixture: ComponentFixture<Shell>;
  let element: HTMLElement;

  async function setup(user: AuthUser | null): Promise<void> {
    user$ = new BehaviorSubject(user);
    // Like Supabase: signing out makes the user stream emit null.
    const signOut = async () => user$.next(null);
    TestBed.configureTestingModule({
      providers: [
        { provide: AuthApi, useValue: { user$, signOut } },
        provideRouter([{ path: '**', component: Page }]),
      ],
    });
    fixture = TestBed.createComponent(Shell);
    element = fixture.nativeElement;
    await TestBed.inject(Router).navigateByUrl('/jobs');
    await fixture.whenStable();
  }

  function navLinks(): (string | null)[] {
    return [...element.querySelectorAll('nav a')].map((link) => link.getAttribute('href'));
  }

  it('shows no navigation and no account menu to anonymous visitors', async () => {
    await setup(null);

    expect(navLinks()).toEqual([]);
    expect(element.querySelector('[aria-label="Open navigation"]')).toBeNull();
    expect(element.querySelector(ACCOUNT_BUTTON)).toBeNull();
    expect(TestBed.inject(Router).url).toBe('/jobs');
  });

  it('shows the navigation to users, who can sign out from the account menu', async () => {
    await setup(USER);
    expect(navLinks()).toEqual(['/dashboard', '/jobs']);

    const loader = TestbedHarnessEnvironment.loader(fixture);
    const menu = await loader.getHarness(MatMenuHarness.with({ selector: ACCOUNT_BUTTON }));
    expect(await (await menu.host()).getAttribute('aria-label')).toBe('Account: ada@example.com');
    await menu.clickItem({ text: /Sign out/ });

    expect(navLinks()).toEqual([]);
    expect(TestBed.inject(Router).url).toBe('/login');
  });

  it('opens the login page when the session ends elsewhere', async () => {
    await setup(USER);

    user$.next(null);
    await fixture.whenStable();

    expect(TestBed.inject(Router).url).toBe('/login');
  });
});
