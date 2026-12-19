import type { Enums } from '../../../core/supabase/database.types';

export type JobStatus = Enums<'job_status'>;
export type WorkMode = Enums<'work_mode'>;
export type JobSource = Enums<'job_source'>;

/**
 * A saved job posting, as the app uses it: camelCase, without the owner (RLS already
 * returns only the user's own jobs).
 *
 * Dates stay strings, so the store holds plain data: `appliedAt` is a calendar day
 * (`2026-12-19`), `createdAt` and `updatedAt` are ISO timestamps. `DatePipe` reads both.
 */
export interface Job {
  id: string;
  title: string;
  company: string;
  url: string | null;
  source: JobSource;
  status: JobStatus;
  isFavorite: boolean;
  location: string | null;
  workMode: WorkMode | null;
  appliedAt: string | null;
  notes: string | null;
  createdAt: string;
  updatedAt: string;
}

/**
 * The fields the user edits in the job form. Like every form model, it has no `null`:
 * an empty optional field is `''`. The mapper turns it into a database row.
 */
export interface JobDraft {
  title: string;
  company: string;
  url: string;
  status: JobStatus;
  location: string;
  workMode: WorkMode | '';
  /** A calendar day (`2026-12-19`), the value of a date input. */
  appliedAt: string;
  notes: string;
}

/** The value of the form for a new job. */
export const EMPTY_JOB_DRAFT: JobDraft = {
  title: '',
  company: '',
  url: '',
  status: 'saved',
  location: '',
  workMode: '',
  appliedAt: '',
  notes: '',
};
