import { inject, Service } from '@angular/core';
import { MatSnackBar, MatSnackBarRef, TextOnlySnackBar } from '@angular/material/snack-bar';
import { merge } from 'rxjs';

const SUCCESS_DURATION_MS = 5000;

interface VisibleError {
  message: string;
  ref: MatSnackBarRef<TextOnlySnackBar>;
}

/** Short messages for the user, shown in a snackbar one at a time. */
@Service()
export class Notifier {
  private readonly snackBar = inject(MatSnackBar);
  private visibleError: VisibleError | null = null;

  /** Confirms an action. Disappears by itself. */
  success(message: string): void {
    this.visibleError = null; // This message takes the place of the error.
    this.snackBar.open(message, undefined, {
      duration: SUCCESS_DURATION_MS,
      politeness: 'polite',
    });
  }

  /** Reports a problem. Stays open until dismissed, so there is always time to read it. */
  error(message: string): void {
    // Reopening would announce the same text again. It could also loop forever: opening the
    // snackbar renders the page, and a broken template then throws the same error again.
    if (this.visibleError?.message === message) return;

    const ref = this.snackBar.open(message, 'Dismiss', { politeness: 'assertive' });
    this.visibleError = { message, ref };

    // afterDismissed waits for the exit animation: onAction reacts to the click right away, so
    // the same error is not lost if it happens again in the meantime.
    merge(ref.onAction(), ref.afterDismissed()).subscribe(() => {
      // A newer error may have replaced this one already.
      if (this.visibleError?.ref === ref) this.visibleError = null;
    });
  }
}
