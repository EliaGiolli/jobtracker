import { ChangeDetectionStrategy, Component } from '@angular/core';
import { EmptyState } from '../../../shared/ui/empty-state/empty-state';
import { PageHeader } from '../../../shared/ui/page-header/page-header';

// Placeholder: the jobs list, with its store and filters, arrives in later PRs.
@Component({
  selector: 'app-jobs-page',
  imports: [EmptyState, PageHeader],
  template: `
    <app-page-header heading="Jobs" description="Every job posting you saved" />
    <app-empty-state
      icon="work"
      heading="No jobs yet"
      message="The job postings you save will appear here."
    />
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class JobsPage {}
