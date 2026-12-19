import { DatePipe } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { Title } from '@angular/platform-browser';
import { Router, RouterLink } from '@angular/router';
import { Notifier } from '../../../../core/errors/notifier';
import { Confirmer } from '../../../../shared/ui/confirm-dialog/confirmer';
import { PageHeader } from '../../../../shared/ui/page-header/page-header';
import { Skeleton } from '../../../../shared/ui/skeleton/skeleton';
import { JobNotFound } from '../../components/job-not-found/job-not-found';
import { StatusBadge } from '../../components/status-badge/status-badge';
import { JOB_SOURCE_LABELS } from '../../data/job-source';
import type { Job } from '../../data/job.model';
import { WORK_MODE_LABELS } from '../../data/work-mode';
import { JobsStore } from '../../store/jobs.store';

@Component({
  selector: 'app-job-detail-page',
  imports: [
    DatePipe,
    JobNotFound,
    MatButton,
    MatIcon,
    PageHeader,
    RouterLink,
    Skeleton,
    StatusBadge,
  ],
  templateUrl: './job-detail-page.html',
  styleUrl: './job-detail-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class JobDetailPage {
  protected readonly store = inject(JobsStore);
  private readonly confirmer = inject(Confirmer);
  private readonly notifier = inject(Notifier);
  private readonly router = inject(Router);

  /** Route parameter. */
  readonly id = input.required<string>();

  /** Undefined while the jobs load, and for an id the user does not own. */
  protected readonly job = computed(() => this.store.entityMap()[this.id()]);

  protected readonly sourceLabels = JOB_SOURCE_LABELS;
  protected readonly workModeLabels = WORK_MODE_LABELS;

  /** True from the confirmation until the page closes, or until the request fails. */
  protected readonly isDeleting = signal(false);

  constructor() {
    // Opened from a link or after a refresh, the jobs are not in memory yet.
    if (!this.store.isLoaded()) void this.store.load();

    // The route can only give a generic title: name the job once it is known.
    const title = inject(Title);
    effect(() => {
      const job = this.job();
      if (job) title.setTitle(`${job.title} | JobTracker`);
    });
  }

  protected async delete(job: Job): Promise<void> {
    const confirmed = await this.confirmer.ask({
      heading: 'Delete this job?',
      message: `${job.title} at ${job.company} will be deleted, with its notes. This cannot be undone.`,
      confirmLabel: 'Delete',
      destructive: true,
    });
    if (!confirmed) return;

    this.isDeleting.set(true);
    if (await this.store.remove(job.id)) {
      this.notifier.success('Job deleted.');
      await this.router.navigateByUrl('/jobs');
      return;
    }
    this.isDeleting.set(false);
    const error = this.store.error();
    if (error) this.notifier.error(error.message);
  }
}
