import { Constants } from '../../../core/supabase/database.types';
import type { WorkMode } from './job.model';

export const WORK_MODES: readonly WorkMode[] = Constants.public.Enums.work_mode;

export const WORK_MODE_LABELS: Record<WorkMode, string> = {
  onsite: 'On site',
  hybrid: 'Hybrid',
  remote: 'Remote',
};
