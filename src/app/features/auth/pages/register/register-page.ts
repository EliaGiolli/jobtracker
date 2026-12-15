import {
  ChangeDetectionStrategy,
  Component,
  effect,
  ElementRef,
  inject,
  input,
  signal,
  viewChild,
} from '@angular/core';
import {
  email,
  form,
  FormField,
  FormRoot,
  minLength,
  required,
  validate,
} from '@angular/forms/signals';
import { MatButton } from '@angular/material/button';
import { MatError, MatFormField, MatHint, MatLabel } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { Router, RouterLink } from '@angular/router';
import { AuthStore } from '../../../../core/auth/auth.store';
import { PageHeader } from '../../../../shared/ui/page-header/page-header';

// Keep in sync with `minimum_password_length` in supabase/config.jsonc and in the cloud projects.
const MIN_PASSWORD_LENGTH = 8;

@Component({
  selector: 'app-register-page',
  imports: [
    FormField,
    FormRoot,
    MatButton,
    MatError,
    MatFormField,
    MatHint,
    MatInput,
    MatLabel,
    PageHeader,
    RouterLink,
  ],
  templateUrl: './register-page.html',
  styleUrl: '../auth-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RegisterPage {
  private readonly authStore = inject(AuthStore);
  private readonly router = inject(Router);

  /** Query param set by `authGuard` and kept by the link on the login page. */
  readonly returnUrl = input<string>();

  private readonly account = signal({ email: '', password: '', repeatPassword: '' });

  /** Set when the user has to open the link in the email: the page then shows only that. */
  protected readonly confirmationEmail = signal<string | null>(null);
  private readonly confirmation = viewChild<ElementRef<HTMLElement>>('confirmation');

  protected readonly minPasswordLength = MIN_PASSWORD_LENGTH;

  protected readonly registerForm = form(
    this.account,
    (path) => {
      required(path.email, { message: 'Enter your email address.' });
      email(path.email, { message: 'Enter a valid email address, like name@example.com.' });
      required(path.password, { message: 'Choose a password.' });
      minLength(path.password, MIN_PASSWORD_LENGTH, {
        message: `Use at least ${MIN_PASSWORD_LENGTH} characters.`,
      });
      required(path.repeatPassword, { message: 'Repeat the password.' });
      validate(path.repeatPassword, ({ value, valueOf }) =>
        value() !== '' && value() !== valueOf(path.password)
          ? { kind: 'mismatch', message: 'The two passwords are different.' }
          : undefined,
      );
    },
    {
      submission: {
        action: async () => {
          const { email, password } = this.account();
          const result = await this.authStore.signUp({ email, password });
          const error = this.authStore.error();
          if (error) return error;

          if (result === 'confirmation-required') {
            this.confirmationEmail.set(email);
          } else {
            await this.router.navigateByUrl(this.returnUrl() ?? '/dashboard');
          }
          return;
        },
        onInvalid: (field) => field().errorSummary()[0]?.fieldTree().focusBoundControl(),
      },
    },
  );

  constructor() {
    // The form, and the focused button with it, is gone: move focus to the text that replaced it,
    // so screen readers read it.
    effect(() => this.confirmation()?.nativeElement.focus());
  }
}
