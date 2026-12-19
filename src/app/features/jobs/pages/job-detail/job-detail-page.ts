import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, effect, inject, input } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { PageHeader } from '../../../../shared/ui/page-header/page-header';
import { Skeleton } from '../../../../shared/ui/skeleton/skeleton';
import { JobNotFound } from '../../components/job-not-found/job-not-found';
import { StatusBadge } from '../../components/status-badge/status-badge';
import { JOB_SOURCE_LABELS } from '../../data/job-source';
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

  /** Route parameter. */
  readonly id = input.required<string>();

  /** Undefined while the jobs load, and for an id the user does not own. */
  protected readonly job = computed(() => this.store.entityMap()[this.id()]);

  protected readonly sourceLabels = JOB_SOURCE_LABELS;
  protected readonly workModeLabels = WORK_MODE_LABELS;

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
}
