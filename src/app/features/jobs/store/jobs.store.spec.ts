import { TestBed } from '@angular/core/testing';
import { Subject } from 'rxjs';
import { AuthApi, AuthUser } from '../../../core/auth/auth.api';
import { AuthStore } from '../../../core/auth/auth.store';
import { AppError } from '../../../core/errors/app-error';
import { Job, JobDraft } from '../data/job.model';
import { JobsApi } from '../data/jobs.api';
import { JobsStore } from './jobs.store';

const USER: AuthUser = { id: 'user-1', email: 'ada@example.com' };

function job(id: string, title = 'Angular Developer'): Job {
  return {
    id,
    title,
    company: 'Pixel Harbor',
    url: null,
    source: 'other',
    status: 'saved',
    isFavorite: false,
    location: null,
    workMode: null,
    appliedAt: null,
    notes: null,
    createdAt: '2026-12-01T10:00:00.000Z',
    updatedAt: '2026-12-01T10:00:00.000Z',
  };
}

const DRAFT: JobDraft = {
  title: 'Angular Developer',
  company: 'Pixel Harbor',
  url: '',
  status: 'saved',
  location: '',
  workMode: '',
  appliedAt: '',
  notes: '',
};

describe('JobsStore', () => {
  function setup() {
    const authApi = { user$: new Subject<AuthUser | null>() };
    const api = {
      list: vi.fn<JobsApi['list']>(),
      create: vi.fn<JobsApi['create']>(),
      update: vi.fn<JobsApi['update']>(),
      delete: vi.fn<JobsApi['delete']>(),
    };
    TestBed.configureTestingModule({
      providers: [
        { provide: AuthApi, useValue: authApi },
        { provide: JobsApi, useValue: api },
      ],
    });
    // Like in the app: the store is created on a page behind the auth guard, with a known user.
    TestBed.inject(AuthStore);
    authApi.user$.next(USER);
    return { authApi, api, store: TestBed.inject(JobsStore) };
  }

  it('loads the jobs and tells when they are known', async () => {
    const { api, store } = setup();
    api.list.mockResolvedValue([job('a'), job('b')]);
    expect(store.isLoaded()).toBe(false);

    const load = store.load();
    expect(store.isPending()).toBe(true);
    await load;

    expect(store.ids()).toEqual(['a', 'b']);
    expect(store.isLoaded()).toBe(true);
    expect(store.isFulfilled()).toBe(true);
  });

  it('adds a created job first and replaces an updated one', async () => {
    const { api, store } = setup();
    api.list.mockResolvedValue([job('a'), job('b')]);
    await store.load();

    api.create.mockResolvedValue(job('c'));
    expect(await store.create(DRAFT)).toEqual(job('c'));
    expect(store.ids()).toEqual(['c', 'a', 'b']);

    api.update.mockResolvedValue(job('b', 'Senior Angular Developer'));
    await store.update('b', DRAFT);
    expect(store.entityMap()['b']?.title).toBe('Senior Angular Developer');
    expect(api.update).toHaveBeenCalledExactlyOnceWith('b', DRAFT);

    api.delete.mockResolvedValue();
    expect(await store.remove('a')).toBe(true);
    expect(store.ids()).toEqual(['c', 'b']);
  });

  it('keeps the jobs and exposes the error when a change fails', async () => {
    const { api, store } = setup();
    api.list.mockResolvedValue([job('a')]);
    await store.load();

    api.delete.mockRejectedValue(new AppError('not-found', 'This item does not exist.'));
    expect(await store.remove('a')).toBe(false);

    expect(store.ids()).toEqual(['a']);
    expect(store.error()).toEqual({ kind: 'not-found', message: 'This item does not exist.' });
  });

  it('forgets the jobs when the user changes', async () => {
    const { authApi, api, store } = setup();
    api.list.mockResolvedValue([job('a')]);
    await store.load();
    TestBed.tick();
    expect(store.ids()).toEqual(['a']);

    authApi.user$.next(null);
    TestBed.tick();

    expect(store.ids()).toEqual([]);
    expect(store.isLoaded()).toBe(false);
    expect(store.requestStatus()).toBe('idle');
  });
});
