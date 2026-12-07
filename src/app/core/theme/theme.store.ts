import { DOCUMENT, inject } from '@angular/core';
import { withDevtools } from '@angular-architects/ngrx-toolkit';
import {
  patchState,
  signalStore,
  watchState,
  withHooks,
  withMethods,
  withState,
} from '@ngrx/signals';
import { withLocalStorage } from '../../shared/store/with-local-storage';

export type Theme = 'system' | 'light' | 'dark';

export interface ThemeState {
  theme: Theme;
}

const initialState: ThemeState = {
  theme: 'system',
};

// Value written to `color-scheme` on <html>. The Material tokens are `light-dark()` values,
// so they follow it: 'light dark' lets the operating system decide.
const COLOR_SCHEMES: Record<Theme, string> = {
  system: 'light dark',
  light: 'light',
  dark: 'dark',
};

// Guards what comes back from localStorage: only a known theme is restored.
function isThemeState(value: unknown): value is ThemeState {
  return (
    typeof value === 'object' &&
    value !== null &&
    'theme' in value &&
    typeof value.theme === 'string' &&
    // hasOwn, not `in`: `in` would also accept inherited names such as 'toString'.
    Object.hasOwn(COLOR_SCHEMES, value.theme)
  );
}

export const ThemeStore = signalStore(
  { providedIn: 'root' },
  withDevtools('theme'),
  withState(initialState),
  withLocalStorage('theme', isThemeState),
  withMethods((store) => ({
    setTheme(theme: Theme): void {
      patchState(store, { theme });
    },
  })),
  withHooks({
    // onInit runs in an injection context, so inject() works here.
    onInit(store) {
      const root = inject(DOCUMENT).documentElement;

      // Runs right away with the current (possibly restored) theme, then on every change.
      // An inline style wins over `color-scheme: light dark` from styles.scss.
      watchState(store, ({ theme }) => {
        root.style.setProperty('color-scheme', COLOR_SCHEMES[theme]);
      });
    },
  }),
);
