import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { HarnessLoader } from '@angular/cdk/testing';
import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { MatButtonHarness } from '@angular/material/button/testing';
import { MatFormFieldHarness } from '@angular/material/form-field/testing';
import { MatInputHarness } from '@angular/material/input/testing';
import { provideRouter, Router, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { of } from 'rxjs';
import { AuthApi } from '../../../../core/auth/auth.api';
import { AppError } from '../../../../core/errors/app-error';
import { LoginPage } from './login-page';

@Component({ template: '', changeDetection: ChangeDetectionStrategy.OnPush })
class Page {}

describe('LoginPage', () => {
  const signIn = vi.fn<AuthApi['signIn']>();
  let harness: RouterTestingHarness;
  let loader: HarnessLoader;

  beforeEach(async () => {
    signIn.mockReset().mockResolvedValue();
    TestBed.configureTestingModule({
      providers: [
        { provide: AuthApi, useValue: { user$: of(null), signIn } },
        provideRouter(
          [
            { path: 'login', component: LoginPage },
            { path: '**', component: Page },
          ],
          withComponentInputBinding(),
        ),
      ],
    });
    harness = await RouterTestingHarness.create();
    loader = TestbedHarnessEnvironment.loader(harness.fixture);
  });

  async function fillAndSubmit(email: string, password: string): Promise<void> {
    const [emailInput, passwordInput] = await loader.getAllHarnesses(MatInputHarness);
    await emailInput.setValue(email);
    await passwordInput.setValue(password);
    await submit();
  }

  async function submit(): Promise<void> {
    await (await loader.getHarness(MatButtonHarness.with({ text: 'Sign in' }))).click();
  }

  it('explains what is missing and moves focus to the first invalid field', async () => {
    await harness.navigateByUrl('/login');

    await submit();

    const fields = await loader.getAllHarnesses(MatFormFieldHarness);
    expect(await fields[0].getTextErrors()).toEqual(['Enter your email address.']);
    expect(await fields[1].getTextErrors()).toEqual(['Enter your password.']);
    expect(await (await loader.getHarness(MatInputHarness)).isFocused()).toBe(true);
    expect(signIn).not.toHaveBeenCalled();
  });

  it('stays on the page and shows why the sign-in failed', async () => {
    signIn.mockRejectedValue(new AppError('auth', 'Wrong email or password.'));
    await harness.navigateByUrl('/login');

    await fillAndSubmit('ada@example.com', 'wrong');

    const alert = harness.routeNativeElement?.querySelector('[role="alert"]');
    expect(alert?.textContent).toBe('Wrong email or password.');
    expect(TestBed.inject(Router).url).toBe('/login');
  });

  it.each([
    ['/login', '/dashboard'],
    ['/login?returnUrl=%2Fjobs%3Fstatus%3Doffer', '/jobs?status=offer'],
  ])('after signing in from %s opens %s', async (from, to) => {
    await harness.navigateByUrl(from);

    await fillAndSubmit('ada@example.com', 'correct-horse');

    expect(signIn).toHaveBeenCalledExactlyOnceWith({
      email: 'ada@example.com',
      password: 'correct-horse',
    });
    expect(TestBed.inject(Router).url).toBe(to);
  });
});
