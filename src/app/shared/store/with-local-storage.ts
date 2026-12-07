import { patchState, signalStoreFeature, type, watchState, withHooks } from '@ngrx/signals';

/**
 * Persists the whole store state in localStorage under `key`.
 *
 * On init it restores the saved state, then it saves the state again after every change.
 * Data in localStorage can be stale, edited by hand or corrupted, so it is restored only
 * when `isValid` accepts it; otherwise the store keeps its initial state.
 *
 * Place it after `withState`, so the state it persists is already defined:
 *
 * ```ts
 * signalStore(withState(initialState), withLocalStorage('theme', isThemeState));
 * ```
 */
export function withLocalStorage<State extends object>(
  key: string,
  isValid: (saved: unknown) => saved is State,
) {
  return signalStoreFeature(
    { state: type<State>() },
    withHooks({
      onInit(store) {
        // Restore first: if the watcher started first, it would overwrite the saved
        // value with the initial state before we could read it.
        const saved = readFromStorage(key);
        if (isValid(saved)) {
          patchState(store, saved);
        }

        // watchState runs right away and then synchronously after every state change.
        watchState(store, (state) => writeToStorage(key, state));
      },
    }),
  );
}

function readFromStorage(key: string): unknown {
  try {
    const raw = localStorage.getItem(key);
    return raw === null ? null : JSON.parse(raw);
  } catch {
    // Invalid JSON, or storage blocked by the browser (e.g. strict privacy settings).
    return null;
  }
}

function writeToStorage(key: string, state: object): void {
  try {
    localStorage.setItem(key, JSON.stringify(state));
  } catch {
    // Quota exceeded or storage blocked: the app keeps working with in-memory state only.
  }
}
