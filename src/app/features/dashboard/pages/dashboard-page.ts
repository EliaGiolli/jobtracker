import { ChangeDetectionStrategy, Component } from '@angular/core';

// Placeholder: the overview (status counts, latest jobs) arrives with the dashboard PR.
@Component({
  selector: 'app-dashboard-page',
  template: `
    <h1>Dashboard</h1>
    <p>An overview of your applications will appear here.</p>
  `,
  styles: `
    h1 {
      margin: 0 0 var(--app-space-2);
      font: var(--mat-sys-headline-small);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardPage {}
