import { CdkTextareaAutosize } from '@angular/cdk/text-field';
import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { FieldTree, FormField, FormRoot } from '@angular/forms/signals';
import { MatButton } from '@angular/material/button';
import { MatError, MatFormField, MatHint, MatLabel } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatOption, MatSelect } from '@angular/material/select';
import { JOB_STATUS_META, JOB_STATUSES } from '../../data/job-status';
import type { JobDraft } from '../../data/job.model';
import { WORK_MODE_LABELS, WORK_MODES } from '../../data/work-mode';

/**
 * The fields of a job, shared by the create and edit pages. The page owns the form: it builds
 * it with `jobDraftSchema` and decides what submitting does, so it also knows whether the
 * form has unsaved changes. Projected content goes before the submit button (a cancel link).
 *
 * ```html
 * <app-job-form [form]="jobForm" submitLabel="Save job">
 *   <a matButton routerLink="/jobs">Cancel</a>
 * </app-job-form>
 * ```
 */
@Component({
  selector: 'app-job-form',
  imports: [
    CdkTextareaAutosize,
    FormField,
    FormRoot,
    MatButton,
    MatError,
    MatFormField,
    MatHint,
    MatInput,
    MatLabel,
    MatOption,
    MatSelect,
  ],
  templateUrl: './job-form.html',
  styleUrl: './job-form.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class JobForm {
  readonly form = input.required<FieldTree<JobDraft>>();
  readonly submitLabel = input.required<string>();

  protected readonly statuses = JOB_STATUSES;
  protected readonly statusMeta = JOB_STATUS_META;
  protected readonly workModes = WORK_MODES;
  protected readonly workModeLabels = WORK_MODE_LABELS;
}
