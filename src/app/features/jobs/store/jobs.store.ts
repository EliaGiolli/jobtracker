import { effect, inject, untracked } from '@angular/core';
import { withDevtools } from '@angular-architects/ngrx-toolkit';
import { patchState, signalStore, withHooks, withMethods, withState } from '@ngrx/signals';
import {
  prependEntity,
  removeAllEntities,
  removeEntity,
  setAllEntities,
  setEntity,
  withEntities,
} from '@ngrx/signals/entities';
import { AuthStore } from '../../../core/auth/auth.store';
import {
  setError,
  setFulfilled,
  setPending,
  withRequestStatus,
} from '../../../shared/store/with-request-status';
import type { Job, JobDraft } from '../data/job.model';
import { JobsApi } from '../data/jobs.api';

interface JobsState {
  /**
   * True once the jobs have been loaded. Until then an empty list means "not known yet",
   * not "no jobs", and a missing id is not yet a missing job.
   */
  isLoaded: boolean;
}

const initialState: JobsState = { isLoaded: false };

/**
 * The jobs of the signed-in user, newest first, in `entities` and `entityMap`.
 * Its methods never throw: the request status tells how they went.
 * Global, so the list, the detail page and the dashboard share one copy.
 */
export const JobsStore = signalStore(
  { providedIn: 'root' },
  withDevtools('jobs'),
  withEntities<Job>(),
  withState(initialState),
  withRequestStatus(),
  withMethods((store, api = inject(JobsApi)) => ({
    async load(): Promise<void> {
      patchState(store, setPending());
      try {
        const jobs = await api.list();
        patchState(store, setAllEntities(jobs), { isLoaded: true }, setFulfilled());
      } catch (error) {
        patchState(store, setError(error));
      }
    },

    /** Returns the saved job, or null when it fails: read `error` for the reason. */
    async create(draft: JobDraft): Promise<Job | null> {
      patchState(store, setPending());
      try {
        const job = await api.create(draft);
        patchState(store, prependEntity(job), setFulfilled());
        return job;
      } catch (error) {
        patchState(store, setError(error));
        return null;
      }
    },

    /** Returns the saved job, or null when it fails: read `error` for the reason. */
    async update(id: string, draft: JobDraft): Promise<Job | null> {
      patchState(store, setPending());
      try {
        const job = await api.update(id, draft);
        patchState(store, setEntity(job), setFulfilled());
        return job;
      } catch (error) {
        patchState(store, setError(error));
        return null;
      }
    },

    /** Returns false when it fails: read `error` for the reason. */
    async remove(id: string): Promise<boolean> {
      patchState(store, setPending());
      try {
        await api.delete(id);
        patchState(store, removeEntity(id), setFulfilled());
        return true;
      } catch (error) {
        patchState(store, setError(error));
        return false;
      }
    },
  })),
  withHooks({
    onInit(store) {
      // The jobs in memory belong to one user: when someone else signs in, or nobody is
      // signed in any more, forget them, so they never appear to the next user.
      const auth = inject(AuthStore);
      let userId = auth.user()?.id ?? null;
      effect(() => {
        const currentId = auth.user()?.id ?? null;
        if (currentId === userId) return;
        userId = currentId;
        untracked(() =>
          patchState(store, removeAllEntities(), initialState, { requestStatus: 'idle' }),
        );
      });
    },
  }),
);
