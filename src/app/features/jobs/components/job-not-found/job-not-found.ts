import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { EmptyState } from '../../../../shared/ui/empty-state/empty-state';

/**
 * Shown by the pages of one job when the id is not among the user's jobs. RLS returns the
 * same nothing for a deleted job and for someone else's, so the message covers both.
 */
@Component({
  selector: 'app-job-not-found',
  imports: [EmptyState, MatButton, RouterLink],
  template: `
    <app-empty-state
      icon="search_off"
      heading="Job not found"
      message="This job does not exist, or it has been deleted."
    >
      <a matButton="filled" routerLink="/jobs">Go to your jobs</a>
    </app-empty-state>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class JobNotFound {}
