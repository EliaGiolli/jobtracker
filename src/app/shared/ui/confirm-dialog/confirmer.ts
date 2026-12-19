import { inject, Service } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { firstValueFrom } from 'rxjs';
import { ConfirmDialog, ConfirmDialogData } from './confirm-dialog';

/**
 * Asks the user to confirm an action in a dialog. Focus starts on Cancel, so pressing Enter
 * by habit never confirms; Escape and a click outside also cancel.
 *
 * ```ts
 * if (await inject(Confirmer).ask({ heading: 'Delete this job?', message: '…', confirmLabel: 'Delete' })) …
 * ```
 */
@Service()
export class Confirmer {
  private readonly dialog = inject(MatDialog);

  async ask(data: ConfirmDialogData): Promise<boolean> {
    const ref = this.dialog.open<ConfirmDialog, ConfirmDialogData, boolean>(ConfirmDialog, {
      data,
      // Interrupts the user and waits for an answer: announced as an alert dialog.
      role: 'alertdialog',
      autoFocus: 'first-tabbable',
      maxWidth: '28rem',
    });
    return (await firstValueFrom(ref.afterClosed())) === true;
  }
}
