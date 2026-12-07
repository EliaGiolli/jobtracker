import { ChangeDetectionStrategy, Component } from '@angular/core';
import { EmptyState } from '../../../shared/ui/empty-state/empty-state';
import { PageHeader } from '../../../shared/ui/page-header/page-header';

// Placeholder: the overview (status counts, latest jobs) arrives with the dashboard PR.
@Component({
  selector: 'app-dashboard-page',
  imports: [EmptyState, PageHeader],
  template: `
    <app-page-header heading="Dashboard" description="How your applications are going" />
    <app-empty-state
      icon="insights"
      heading="Nothing to show yet"
      message="Once you save a few job postings, your overview will appear here."
    />
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardPage {}
