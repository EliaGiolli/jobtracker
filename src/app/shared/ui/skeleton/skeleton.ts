import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

/**
 * Placeholder lines shown while content loads, shaped like the text that will replace them,
 * so the page does not jump when data arrives. Hidden from screen readers: the container
 * announces the loading state, not the grey bars.
 *
 * ```html
 * <div role="status">
 *   <span class="cdk-visually-hidden">Loading the job…</span>
 *   <app-skeleton [lines]="6" />
 * </div>
 * ```
 */
@Component({
  selector: 'app-skeleton',
  host: { 'aria-hidden': 'true' },
  template: `
    @for (line of rows(); track line) {
      <span class="line"></span>
    }
  `,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      gap: var(--app-space-2);
    }

    .line {
      display: block;
      height: 1rem;
      border-radius: var(--mat-sys-corner-small);
      background: var(--mat-sys-surface-container-highest);
      animation: pulse 1.5s ease-in-out infinite;

      // A shorter last line reads like the end of a paragraph.
      &:last-child:not(:first-child) {
        width: 60%;
      }
    }

    @keyframes pulse {
      50% {
        opacity: 0.5;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .line {
        animation: none;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Skeleton {
  readonly lines = input(3);
  protected readonly rows = computed(() => Array.from({ length: this.lines() }, (_, i) => i));
}
