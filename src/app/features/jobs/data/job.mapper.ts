import type { Tables, TablesInsert } from '../../../core/supabase/database.types';
import { detectSource } from './job-source';
import type { Job, JobDraft } from './job.model';

/** A row of `jobs` as the api reads it: every column but the owner. */
export type JobRow = Omit<Tables<'jobs'>, 'user_id'>;

/** The columns the app writes when it creates or edits a job. Valid for insert and update. */
export type JobRowInput = Required<
  Pick<
    TablesInsert<'jobs'>,
    | 'title'
    | 'company'
    | 'url'
    | 'source'
    | 'status'
    | 'location'
    | 'work_mode'
    | 'applied_at'
    | 'notes'
  >
>;

export function toJob(row: JobRow): Job {
  return {
    id: row.id,
    title: row.title,
    company: row.company,
    url: row.url,
    source: row.source,
    status: row.status,
    isFavorite: row.is_favorite,
    location: row.location,
    workMode: row.work_mode,
    appliedAt: row.applied_at,
    notes: row.notes,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

/**
 * Trims every text and stores an empty optional field as `null`, as the database expects:
 * its `CHECK` constraints refuse blank text. The source follows the url, also when it changes.
 */
export function toJobRow(draft: JobDraft): JobRowInput {
  const url = orNull(draft.url);
  return {
    title: draft.title.trim(),
    company: draft.company.trim(),
    url,
    source: detectSource(url),
    status: draft.status,
    location: orNull(draft.location),
    work_mode: draft.workMode === '' ? null : draft.workMode,
    applied_at: orNull(draft.appliedAt),
    notes: orNull(draft.notes),
  };
}

function orNull(text: string): string | null {
  const trimmed = text.trim();
  return trimmed === '' ? null : trimmed;
}

/** The value of the edit form for a saved job: `''` where the job has no value. */
export function toJobDraft(job: Job): JobDraft {
  return {
    title: job.title,
    company: job.company,
    url: job.url ?? '',
    status: job.status,
    location: job.location ?? '',
    workMode: job.workMode ?? '',
    appliedAt: job.appliedAt ?? '',
    notes: job.notes ?? '',
  };
}
