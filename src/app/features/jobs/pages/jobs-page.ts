import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { EmptyState } from '../../../shared/ui/empty-state/empty-state';
import { PageHeader } from '../../../shared/ui/page-header/page-header';
import { JobsStore } from '../store/jobs.store';

// Placeholder that only proves the store loads the jobs: the real list page, with cards and
// loading state, arrives in the next PR.
@Component({
  selector: 'app-jobs-page',
  imports: [EmptyState, PageHeader],
  template: `
    <app-page-header heading="Jobs" description="Every job posting you saved" />
    @if (store.error(); as error) {
      <p role="alert">{{ error.message }}</p>
    } @else if (store.isLoaded() && store.entities().length === 0) {
      <app-empty-state
        icon="work"
        heading="No jobs yet"
        message="The job postings you save will appear here."
      />
    } @else if (store.isLoaded()) {
      <ul>
        @for (job of store.entities(); track job.id) {
          <li>{{ job.title }}, {{ job.company }}</li>
        }
      </ul>
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class JobsPage {
  protected readonly store = inject(JobsStore);

  constructor() {
    // The store never throws: a failure ends up in `error`.
    void this.store.load();
  }
}
