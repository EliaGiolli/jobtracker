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
import { RegisterPage } from './register-page';

@Component({ template: '', changeDetection: ChangeDetectionStrategy.OnPush })
class Page {}

const EMAIL = 'ada@example.com';
const PASSWORD = 'correct-horse';

describe('RegisterPage', () => {
  const signUp = vi.fn<AuthApi['signUp']>();
  let harness: RouterTestingHarness;
  let loader: HarnessLoader;

  beforeEach(async () => {
    signUp.mockReset();
    TestBed.configureTestingModule({
      providers: [
        { provide: AuthApi, useValue: { user$: of(null), signUp } },
        provideRouter(
          [
            { path: 'register', component: RegisterPage },
            { path: '**', component: Page },
          ],
          withComponentInputBinding(),
        ),
      ],
    });
    harness = await RouterTestingHarness.create('/register?returnUrl=%2Fjobs');
    loader = TestbedHarnessEnvironment.loader(harness.fixture);
  });

  async function fillAndSubmit(...values: string[]): Promise<void> {
    const inputs = await loader.getAllHarnesses(MatInputHarness);
    for (const [index, value] of values.entries()) {
      await inputs[index].setValue(value);
    }
    await (await loader.getHarness(MatButtonHarness.with({ text: 'Create account' }))).click();
  }

  it('rejects a short password and a different repetition', async () => {
    await fillAndSubmit(EMAIL, 'short', 'shirt');

    const fields = await loader.getAllHarnesses(MatFormFieldHarness);
    expect(await fields[1].getTextErrors()).toEqual(['Use at least 8 characters.']);
    expect(await fields[2].getTextErrors()).toEqual(['The two passwords are different.']);
    expect(signUp).not.toHaveBeenCalled();
  });

  it('asks to check the email when the address must be confirmed', async () => {
    signUp.mockResolvedValue('confirmation-required');

    await fillAndSubmit(EMAIL, PASSWORD, PASSWORD);

    const page = harness.routeNativeElement;
    expect(signUp).toHaveBeenCalledExactlyOnceWith({ email: EMAIL, password: PASSWORD });
    expect(page?.querySelector('h1')?.textContent).toBe('Check your email');
    expect(page?.querySelector('form')).toBeNull();
    expect(document.activeElement?.textContent).toContain(EMAIL);
  });

  it('opens the requested page when the user is signed in right away', async () => {
    signUp.mockResolvedValue('signed-in');

    await fillAndSubmit(EMAIL, PASSWORD, PASSWORD);

    expect(TestBed.inject(Router).url).toBe('/jobs');
  });

  it('shows why the sign-up failed and keeps the form', async () => {
    signUp.mockRejectedValue(new AppError('rate-limit', 'Too many attempts.'));

    await fillAndSubmit(EMAIL, PASSWORD, PASSWORD);

    const page = harness.routeNativeElement;
    expect(page?.querySelector('[role="alert"]')?.textContent).toBe('Too many attempts.');
    expect(page?.querySelector('form')).not.toBeNull();
  });
});
