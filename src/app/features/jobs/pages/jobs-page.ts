import { ChangeDetectionStrategy, Component } from '@angular/core';

// Placeholder: the jobs list, with its store and filters, arrives in later PRs.
@Component({
  selector: 'app-jobs-page',
  template: `
    <h1>Jobs</h1>
    <p>Your saved job postings will appear here.</p>
  `,
  styles: `
    h1 {
      margin: 0 0 var(--app-space-2);
      font: var(--mat-sys-headline-small);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class JobsPage {}
