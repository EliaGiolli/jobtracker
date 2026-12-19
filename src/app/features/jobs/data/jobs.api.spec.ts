import { TestBed } from '@angular/core/testing';
import { createClient } from '@supabase/supabase-js';
import { SUPABASE_CLIENT } from '../../../core/supabase/supabase-client';
import { JobRow } from './job.mapper';
import { JobDraft } from './job.model';
import { JobsApi } from './jobs.api';

const ROW: JobRow = {
  id: '6f1c2a0e-0000-4000-8000-000000000001',
  title: 'Angular Developer',
  company: 'Pixel Harbor',
  url: 'https://it.indeed.com/viewjob?jk=1',
  source: 'indeed',
  status: 'saved',
  is_favorite: false,
  location: null,
  work_mode: null,
  applied_at: null,
  notes: null,
  created_at: '2026-12-01T10:00:00.000Z',
  updated_at: '2026-12-01T10:00:00.000Z',
};

const DRAFT: JobDraft = {
  title: ' Angular Developer ',
  company: 'Pixel Harbor',
  url: 'https://it.indeed.com/viewjob?jk=1',
  status: 'saved',
  location: '',
  workMode: '',
  appliedAt: '',
  notes: '',
};

// What PostgREST answers when `single()` finds no row, as for a job hidden by RLS.
const NO_ROWS = {
  code: 'PGRST116',
  details: 'The result contains 0 rows',
  hint: null,
  message: 'Cannot coerce the result to a single JSON object',
};

// The real Supabase client with a fake network, so the tests also check the requests it sends.
describe('JobsApi', () => {
  const fetch = vi.fn<typeof globalThis.fetch>();
  let api: JobsApi;

  function respondWith(status: number, body: unknown): void {
    fetch.mockResolvedValueOnce(
      new Response(JSON.stringify(body), {
        status,
        headers: { 'content-type': 'application/json' },
      }),
    );
  }

  function lastRequest(): { url: URL; method: string | undefined; body: unknown } {
    const [input, init] = fetch.mock.lastCall ?? [];
    return {
      url: new URL(String(input)),
      method: init?.method,
      body: typeof init?.body === 'string' ? JSON.parse(init.body) : undefined,
    };
  }

  beforeEach(() => {
    fetch.mockReset();
    const client = createClient('http://supabase.test', 'publishable-key', {
      auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
      global: { fetch },
    });
    TestBed.configureTestingModule({
      providers: [{ provide: SUPABASE_CLIENT, useValue: client }],
    });
    api = TestBed.inject(JobsApi);
  });

  it('lists the jobs newest first, without the owner column', async () => {
    respondWith(200, [ROW]);

    const jobs = await api.list();

    expect(jobs).toEqual([expect.objectContaining({ id: ROW.id, isFavorite: false })]);
    const { url } = lastRequest();
    expect(url.pathname).toBe('/rest/v1/jobs');
    expect(url.searchParams.get('order')).toBe('created_at.desc');
    expect(url.searchParams.get('select')).not.toContain('user_id');
  });

  it('creates a job from a cleaned draft and returns the saved job', async () => {
    respondWith(201, ROW);

    const job = await api.create(DRAFT);

    expect(job.id).toBe(ROW.id);
    const { method, body } = lastRequest();
    expect(method).toBe('POST');
    expect(body).toEqual({
      title: 'Angular Developer',
      company: 'Pixel Harbor',
      url: 'https://it.indeed.com/viewjob?jk=1',
      source: 'indeed',
      status: 'saved',
      location: null,
      work_mode: null,
      applied_at: null,
      notes: null,
    });
  });

  it('treats a job it cannot see as not found when updating or deleting', async () => {
    respondWith(406, NO_ROWS);
    await expect(api.update(ROW.id, DRAFT)).rejects.toMatchObject({ kind: 'not-found' });
    expect(lastRequest().method).toBe('PATCH');
    expect(lastRequest().url.searchParams.get('id')).toBe(`eq.${ROW.id}`);

    respondWith(406, NO_ROWS);
    await expect(api.delete(ROW.id)).rejects.toMatchObject({ kind: 'not-found' });
    expect(lastRequest().method).toBe('DELETE');
    expect(lastRequest().url.searchParams.get('id')).toBe(`eq.${ROW.id}`);
  });
});
