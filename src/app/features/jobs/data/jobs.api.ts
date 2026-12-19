import { inject, Service } from '@angular/core';
import { toAppError } from '../../../core/errors/app-error';
import { SUPABASE_CLIENT } from '../../../core/supabase/supabase-client';
import { toJob, toJobRow } from './job.mapper';
import type { Job, JobDraft } from './job.model';

// Every column but `user_id`: RLS already filters on it, and the app never shows it.
const JOB_COLUMNS =
  'id, title, company, url, source, status, is_favorite, location, work_mode, applied_at, notes, created_at, updated_at';

/**
 * Reads and writes the user's jobs. RLS decides which rows exist for the user, so a job of
 * someone else behaves exactly like a job that does not exist.
 * Every method throws an `AppError` when the request fails.
 */
@Service()
export class JobsApi {
  private readonly supabase = inject(SUPABASE_CLIENT);

  /** Every job of the user, newest first. */
  async list(): Promise<Job[]> {
    const { data, error } = await this.supabase
      .from('jobs')
      .select(JOB_COLUMNS)
      .order('created_at', { ascending: false });
    if (error) throw toAppError(error);
    return data.map(toJob);
  }

  /** Returns the job as the database saved it, with its id and dates. */
  async create(draft: JobDraft): Promise<Job> {
    const { data, error } = await this.supabase
      .from('jobs')
      .insert(toJobRow(draft))
      .select(JOB_COLUMNS)
      .single();
    if (error) throw toAppError(error);
    return toJob(data);
  }

  /** Throws a `not-found` error when the job does not exist or belongs to someone else. */
  async update(id: string, draft: JobDraft): Promise<Job> {
    // `single()` asks for exactly one row: when RLS hides it, the answer is the error PGRST116.
    const { data, error } = await this.supabase
      .from('jobs')
      .update(toJobRow(draft))
      .eq('id', id)
      .select(JOB_COLUMNS)
      .single();
    if (error) throw toAppError(error);
    return toJob(data);
  }

  /** Throws a `not-found` error when the job does not exist or belongs to someone else. */
  async delete(id: string): Promise<void> {
    // Without `select().single()` deleting nothing would not be an error.
    const { error } = await this.supabase.from('jobs').delete().eq('id', id).select('id').single();
    if (error) throw toAppError(error);
  }
}
