import { ErrorHandler, inject, Injectable, Injector } from '@angular/core';
import { toAppError } from './app-error';
import { Notifier } from './notifier';

/**
 * Last resort for errors nobody caught: logs them and tells the user.
 * Expected errors (a failed request, a wrong password) are handled where they happen.
 */
@Injectable()
export class GlobalErrorHandler extends ErrorHandler {
  private readonly injector = inject(Injector);

  override handleError(error: unknown): void {
    super.handleError(error); // console.error, with the technical details

    // Resolved here and not in a field: Angular creates the error handler very early, before
    // the services the snackbar needs.
    this.injector.get(Notifier).error(toAppError(error).message);
  }
}
