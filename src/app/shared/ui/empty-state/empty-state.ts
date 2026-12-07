import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { MatIcon } from '@angular/material/icon';

/**
 * Explains why there is nothing to show and, through the projected slot, what to do next.
 * The heading is an <h2>: the page's <h1> belongs to the page header.
 *
 * ```html
 * <app-empty-state icon="work" heading="No jobs yet" message="Saved postings appear here.">
 *   <a matButton="filled" routerLink="/jobs/new">Add your first job</a>
 * </app-empty-state>
 * ```
 */
@Component({
  selector: 'app-empty-state',
  imports: [MatIcon],
  template: `
    <mat-icon class="icon">{{ icon() }}</mat-icon>
    <h2 class="heading">{{ heading() }}</h2>
    @if (message()) {
      <p class="message">{{ message() }}</p>
    }
    <div class="action">
      <ng-content />
    </div>
  `,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: var(--app-space-2);
      padding: var(--app-space-7) var(--app-space-4);
      text-align: center;
    }

    .icon {
      width: 3rem;
      height: 3rem;
      font-size: 3rem;
      color: var(--mat-sys-on-surface-variant);
    }

    .heading {
      margin: var(--app-space-2) 0 0;
      font: var(--mat-sys-title-large);
    }

    .message {
      max-width: 40ch;
      margin: 0;
      color: var(--mat-sys-on-surface-variant);
    }

    .action {
      margin-block-start: var(--app-space-3);

      &:empty {
        display: none;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EmptyState {
  readonly heading = input.required<string>();
  readonly message = input<string>();
  readonly icon = input('inbox');
}
