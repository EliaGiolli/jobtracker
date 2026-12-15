import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';

/**
 * Explains why a link from an email did not work. Supabase sends the visitor back to the home
 * page with the reason in the fragment: `/#error=access_denied&error_code=otp_expired&…`.
 * The text in the URL is never shown: anyone can write a link with any text in it.
 */
@Component({
  selector: 'app-link-error-notice',
  template: `
    @if (hasError()) {
      <div class="notice" role="alert">
        <p class="heading">This link is no longer valid</p>
        <p class="text">
          It has expired or was already used. Try to sign in: if your address is not confirmed yet,
          create the account again to get a new link.
        </p>
      </div>
    }
  `,
  styles: `
    .notice {
      padding: var(--app-space-4);
      border-radius: var(--mat-sys-corner-medium);
      background: var(--mat-sys-error-container);
      color: var(--mat-sys-on-error-container);
    }

    .heading {
      margin: 0 0 var(--app-space-1);
      font: var(--mat-sys-title-medium);
    }

    .text {
      margin: 0;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LinkErrorNotice {
  private readonly fragment = toSignal(inject(ActivatedRoute).fragment);
  protected readonly hasError = computed(() =>
    new URLSearchParams(this.fragment() ?? '').has('error'),
  );
}
