import { computed } from '@angular/core';
import { signalStoreFeature, withComputed, withState } from '@ngrx/signals';
import { AppError, toAppError } from '../../core/errors/app-error';

/** A plain copy of an `AppError`: store state holds data, not class instances. */
export type RequestError = Pick<AppError, 'kind' | 'message'>;

// One value instead of separate flags, so "loading and failed" cannot be represented.
export type RequestStatus = 'idle' | 'pending' | 'fulfilled' | { error: RequestError };

export interface RequestStatusState {
  requestStatus: RequestStatus;
}

/**
 * Tracks the status of a request: adds `requestStatus` and the signals `isPending`,
 * `isFulfilled` and `error`.
 *
 * Change it with the updaters below, in the same `patchState` call as the data:
 *
 * ```ts
 * patchState(store, setPending());
 * patchState(store, setAllEntities(jobs), setFulfilled());
 * patchState(store, setError(error));
 * ```
 */
export function withRequestStatus() {
  return signalStoreFeature(
    withState<RequestStatusState>({ requestStatus: 'idle' }),
    withComputed(({ requestStatus }) => ({
      isPending: computed(() => requestStatus() === 'pending'),
      isFulfilled: computed(() => requestStatus() === 'fulfilled'),
      error: computed(() => {
        const status = requestStatus();
        return typeof status === 'object' ? status.error : null;
      }),
    })),
  );
}

export function setPending(): RequestStatusState {
  return { requestStatus: 'pending' };
}

export function setFulfilled(): RequestStatusState {
  return { requestStatus: 'fulfilled' };
}

/** Accepts whatever was caught: `message` is always safe to show to the user. */
export function setError(error: unknown): RequestStatusState {
  const { kind, message } = toAppError(error);
  return { requestStatus: { error: { kind, message } } };
}
