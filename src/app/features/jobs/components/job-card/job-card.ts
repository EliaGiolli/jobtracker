import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { MatIconAnchor } from '@angular/material/button';
import { MatCard } from '@angular/material/card';
import { MatIcon } from '@angular/material/icon';
import { MatTooltip } from '@angular/material/tooltip';
import { RouterLink } from '@angular/router';
import { JOB_SOURCE_LABELS } from '../../data/job-source';
import type { Job } from '../../data/job.model';
import { WORK_MODE_LABELS } from '../../data/work-mode';
import { StatusBadge } from '../status-badge/status-badge';

/**
 * A job in the list. The title links to the detail page and its click area covers the whole
 * card; the link to the posting stays a separate control above it.
 */
@Component({
  selector: 'app-job-card',
  imports: [DatePipe, MatCard, MatIcon, MatIconAnchor, MatTooltip, RouterLink, StatusBadge],
  templateUrl: './job-card.html',
  styleUrl: './job-card.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class JobCard {
  readonly job = input.required<Job>();

  /** Location and work mode, the ones that are known. */
  protected readonly details = computed(() => {
    const { location, workMode } = this.job();
    return [location, workMode && WORK_MODE_LABELS[workMode]].filter(Boolean).join(' · ');
  });

  protected readonly postingLabel = computed(() => {
    const { source } = this.job();
    const site = source === 'other' ? '' : ` on ${JOB_SOURCE_LABELS[source]}`;
    return `Open the posting${site} (new tab)`;
  });
}
