import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { EmptyState } from '../../../../shared/ui/empty-state/empty-state';
import { PageHeader } from '../../../../shared/ui/page-header/page-header';
import { Skeleton } from '../../../../shared/ui/skeleton/skeleton';
import { JobCard } from '../../components/job-card/job-card';
import { JobsStore } from '../../store/jobs.store';

@Component({
  selector: 'app-jobs-list-page',
  imports: [EmptyState, JobCard, MatButton, MatIcon, PageHeader, RouterLink, Skeleton],
  templateUrl: './jobs-list-page.html',
  styleUrl: './jobs-list-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class JobsListPage {
  protected readonly store = inject(JobsStore);

  /** Placeholder cards while the jobs load for the first time. */
  protected readonly skeletonCards = [0, 1, 2];

  constructor() {
    // Every visit refreshes the list. Jobs already in memory stay visible meanwhile.
    void this.store.load();
  }

  protected retry(): void {
    void this.store.load();
  }
}
