import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * Top of every page: the page's only <h1>, an optional description and an actions slot.
 * Inputs are named `heading`/`description`, not `title`, so no native tooltip appears.
 *
 * ```html
 * <app-page-header heading="Jobs" description="Every posting you saved">
 *   <a matButton="filled" routerLink="/jobs/new">Add job</a>
 * </app-page-header>
 * ```
 */
@Component({
  selector: 'app-page-header',
  template: `
    <div>
      <h1 class="heading">{{ heading() }}</h1>
      @if (description()) {
        <p class="description">{{ description() }}</p>
      }
    </div>
    <div class="actions">
      <ng-content />
    </div>
  `,
  styles: `
    :host {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: var(--app-space-3) var(--app-space-4);
      margin-block-end: var(--app-space-5);
    }

    .heading {
      margin: 0;
      font: var(--mat-sys-headline-small);
    }

    .description {
      margin: var(--app-space-1) 0 0;
      color: var(--mat-sys-on-surface-variant);
    }

    .actions {
      display: flex;
      flex-wrap: wrap;
      gap: var(--app-space-2);

      &:empty {
        display: none;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PageHeader {
  readonly heading = input.required<string>();
  readonly description = input<string>();
}
