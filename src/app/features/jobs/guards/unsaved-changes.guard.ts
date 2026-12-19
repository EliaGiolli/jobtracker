import { inject } from '@angular/core';
import { CanDeactivateFn } from '@angular/router';
import { Confirmer } from '../../../shared/ui/confirm-dialog/confirmer';

/** A page with a form that the user may leave before saving. */
export interface HasUnsavedChanges {
  hasUnsavedChanges(): boolean;
}

/**
 * Asks before leaving a page whose form has changes that were not saved.
 * It covers navigation inside the app only: closing or reloading the tab is not a route change.
 */
export const unsavedChangesGuard: CanDeactivateFn<HasUnsavedChanges> = (page) => {
  if (!page.hasUnsavedChanges()) return true;
  return inject(Confirmer).ask({
    heading: 'Discard your changes?',
    message: 'You have changes that are not saved. If you leave this page, they will be lost.',
    confirmLabel: 'Discard',
    cancelLabel: 'Keep editing',
    destructive: true,
  });
};
