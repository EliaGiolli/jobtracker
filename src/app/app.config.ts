import {
  ApplicationConfig,
  ErrorHandler,
  inject,
  provideAppInitializer,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import { MAT_ICON_DEFAULT_OPTIONS } from '@angular/material/icon';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { AuthStore } from './core/auth/auth.store';
import { GlobalErrorHandler } from './core/errors/global-error-handler';

export const appConfig: ApplicationConfig = {
  providers: [
    // Sends uncaught errors and rejected promises to the ErrorHandler.
    provideBrowserGlobalErrorListeners(),
    { provide: ErrorHandler, useClass: GlobalErrorHandler },
    // Creates the Supabase client before the router starts: after an email confirmation it reads the
    // session from the URL. It does not wait for the session, so a slow network cannot block the app.
    provideAppInitializer(() => {
      inject(AuthStore);
    }),
    provideRouter(routes),
    // mat-icon uses the Material Symbols font loaded in index.html (Material 3 icons).
    { provide: MAT_ICON_DEFAULT_OPTIONS, useValue: { fontSet: 'material-symbols-outlined' } },
  ],
};
