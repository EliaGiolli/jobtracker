import { Constants } from '../../../core/supabase/database.types';
import type { JobStatus } from './job.model';

/** Every status in the order a job moves through them: menus, filters and counts use it. */
export const JOB_STATUSES: readonly JobStatus[] = Constants.public.Enums.job_status;

export interface JobStatusMeta {
  label: string;
  /** A Material Symbols name. */
  icon: string;
}

/**
 * How each status looks. Colors are not here: they are the tokens `--app-status-<status>`,
 * `--app-status-<status>-container` and `--app-status-<status>-on-container`.
 */
export const JOB_STATUS_META: Record<JobStatus, JobStatusMeta> = {
  saved: { label: 'Saved', icon: 'bookmark' },
  applied: { label: 'Applied', icon: 'send' },
  interview: { label: 'Interview', icon: 'forum' },
  offer: { label: 'Offer', icon: 'handshake' },
  rejected: { label: 'Rejected', icon: 'block' },
};
