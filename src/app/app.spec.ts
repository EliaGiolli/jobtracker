import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { of } from 'rxjs';
import { App } from './app';
import { routes } from './app.routes';
import { AuthApi, AuthUser } from './core/auth/auth.api';

describe('App', () => {
  async function openHome(user: AuthUser | null): Promise<HTMLElement> {
    TestBed.configureTestingModule({
      providers: [provideRouter(routes), { provide: AuthApi, useValue: { user$: of(user) } }],
    });
    const fixture = TestBed.createComponent(App);
    await TestBed.inject(Router).navigateByUrl('/');
    await fixture.whenStable();
    return fixture.nativeElement;
  }

  it('shows the landing page to visitors, inside the shell', async () => {
    const element = await openHome(null);

    expect(element.querySelector('app-shell .title')?.textContent).toContain('JobTracker');
    expect(element.querySelector('app-landing-page a[href="/register"]')).not.toBeNull();
    expect(element.querySelector('app-landing-page a[href="/login"]')).not.toBeNull();
  });

  it('sends signed-in users from the home page to the dashboard', async () => {
    const element = await openHome({ id: 'user-1', email: 'ada@example.com' });

    expect(TestBed.inject(Router).url).toBe('/dashboard');
    expect(element.querySelector('app-dashboard-page')).not.toBeNull();
  });
});
