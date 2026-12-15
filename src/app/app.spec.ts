import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { App } from './app';
import { routes } from './app.routes';
import { AuthApi } from './core/auth/auth.api';

describe('App', () => {
  it('renders the shell with the app name', async () => {
    TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes), { provide: AuthApi, useValue: { user$: of(null) } }],
    });
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('app-shell .title')?.textContent).toContain('JobTracker');
  });
});
