import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { RouterLink } from '@angular/router';

// Shown for any URL that matches no route (the `**` route).
@Component({
  selector: 'app-not-found-page',
  imports: [MatButton, RouterLink],
  template: `
    <h1>Page not found</h1>
    <p>The page you are looking for does not exist or has been moved.</p>
    <a matButton="filled" routerLink="/dashboard">Go to the dashboard</a>
  `,
  styles: `
    h1 {
      margin: 0 0 var(--app-space-2);
      font: var(--mat-sys-headline-small);
    }

    p {
      margin: 0 0 var(--app-space-5);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotFoundPage {}
