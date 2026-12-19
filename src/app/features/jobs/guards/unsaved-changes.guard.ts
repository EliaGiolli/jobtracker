import { DOCUMENT, inject } from '@angular/core';
import { CanDeactivateFn } from '@angular/router';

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
  return (
    inject(DOCUMENT).defaultView?.confirm('Leave this page? Your changes will be lost.') ?? true
  );
};
