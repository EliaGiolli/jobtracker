import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { form } from '@angular/forms/signals';
import { MatButton } from '@angular/material/button';
import { Router, RouterLink } from '@angular/router';
import { Notifier } from '../../../../core/errors/notifier';
import { PageHeader } from '../../../../shared/ui/page-header/page-header';
import { jobDraftSchema } from '../../components/job-form/job-draft.schema';
import { JobForm } from '../../components/job-form/job-form';
import { EMPTY_JOB_DRAFT } from '../../data/job.model';
import { HasUnsavedChanges } from '../../guards/unsaved-changes.guard';
import { JobsStore } from '../../store/jobs.store';

@Component({
  selector: 'app-job-create-page',
  imports: [JobForm, MatButton, PageHeader, RouterLink],
  template: `
    <app-page-header heading="Add a job" description="Save a job posting to keep track of it." />
    <app-job-form [form]="jobForm" submitLabel="Save job">
      <a matButton routerLink="/jobs">Cancel</a>
    </app-job-form>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class JobCreatePage implements HasUnsavedChanges {
  private readonly store = inject(JobsStore);
  private readonly router = inject(Router);
  private readonly notifier = inject(Notifier);

  private readonly draft = signal(EMPTY_JOB_DRAFT);

  protected readonly jobForm = form(this.draft, jobDraftSchema, {
    submission: {
      action: async () => {
        const job = await this.store.create(this.draft());
        if (!job) return this.store.error() ?? undefined;

        // Saved: leaving the page must not ask about unsaved changes.
        this.jobForm().reset();
        this.notifier.success('Job saved.');
        await this.router.navigate(['/jobs', job.id]);
        return;
      },
      onInvalid: (field) => field().errorSummary()[0]?.fieldTree().focusBoundControl(),
    },
  });

  hasUnsavedChanges(): boolean {
    return this.jobForm().dirty();
  }
}
