import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { JOB_STATUS_META } from '../../data/job-status';
import type { JobStatus } from '../../data/job.model';

/**
 * The status of a job, with its icon and its own colors. The label carries the meaning:
 * the color only helps to scan a list.
 */
@Component({
  selector: 'app-status-badge',
  imports: [MatIcon],
  host: {
    '[style.background-color]': "'var(--app-status-' + status() + '-container)'",
    '[style.color]': "'var(--app-status-' + status() + '-on-container)'",
  },
  template: `
    <mat-icon class="icon">{{ meta().icon }}</mat-icon>
    {{ meta().label }}
  `,
  styles: `
    :host {
      display: inline-flex;
      align-items: center;
      gap: var(--app-space-1);
      padding: var(--app-space-1) var(--app-space-3) var(--app-space-1) var(--app-space-2);
      border-radius: var(--mat-sys-corner-small);
      font: var(--mat-sys-label-large);
      white-space: nowrap;
    }

    .icon {
      width: 1.125rem;
      height: 1.125rem;
      font-size: 1.125rem;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StatusBadge {
  readonly status = input.required<JobStatus>();
  protected readonly meta = computed(() => JOB_STATUS_META[this.status()]);
}
