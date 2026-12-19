import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  linkedSignal,
} from '@angular/core';
import { form } from '@angular/forms/signals';
import { MatButton } from '@angular/material/button';
import { Router, RouterLink } from '@angular/router';
import { Notifier } from '../../../../core/errors/notifier';
import { PageHeader } from '../../../../shared/ui/page-header/page-header';
import { Skeleton } from '../../../../shared/ui/skeleton/skeleton';
import { jobDraftSchema } from '../../components/job-form/job-draft.schema';
import { JobForm } from '../../components/job-form/job-form';
import { JobNotFound } from '../../components/job-not-found/job-not-found';
import { toJobDraft } from '../../data/job.mapper';
import { EMPTY_JOB_DRAFT } from '../../data/job.model';
import { HasUnsavedChanges } from '../../guards/unsaved-changes.guard';
import { JobsStore } from '../../store/jobs.store';

@Component({
  selector: 'app-job-edit-page',
  imports: [JobForm, JobNotFound, MatButton, PageHeader, RouterLink, Skeleton],
  templateUrl: './job-edit-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class JobEditPage implements HasUnsavedChanges {
  protected readonly store = inject(JobsStore);
  private readonly router = inject(Router);
  private readonly notifier = inject(Notifier);

  /** Route parameter. */
  readonly id = input.required<string>();

  /** Undefined while the jobs load, and for an id the user does not own. */
  protected readonly job = computed(() => this.store.entityMap()[this.id()]);

  // Follows the saved job until it is known; from then on it holds what the user types.
  private readonly draft = linkedSignal(() => {
    const job = this.job();
    return job ? toJobDraft(job) : EMPTY_JOB_DRAFT;
  });

  protected readonly jobForm = form(this.draft, jobDraftSchema, {
    submission: {
      action: async () => {
        const job = await this.store.update(this.id(), this.draft());
        if (!job) return this.store.error() ?? undefined;

        // Saved: leaving the page must not ask about unsaved changes.
        this.jobForm().reset();
        this.notifier.success('Changes saved.');
        await this.router.navigate(['/jobs', job.id]);
        return;
      },
      onInvalid: (field) => field().errorSummary()[0]?.fieldTree().focusBoundControl(),
    },
  });

  constructor() {
    // Opened from a link or after a refresh, the jobs are not in memory yet.
    if (!this.store.isLoaded()) void this.store.load();
  }

  hasUnsavedChanges(): boolean {
    return this.jobForm().dirty();
  }
}
