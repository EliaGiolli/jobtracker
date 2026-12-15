import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { PageHeader } from '../../../shared/ui/page-header/page-header';

// Shown for any URL that matches no route (the `**` route).
@Component({
  selector: 'app-not-found-page',
  imports: [MatButton, PageHeader, RouterLink],
  template: `
    <app-page-header
      heading="Page not found"
      description="The page you are looking for does not exist or has been moved."
    >
      <a matButton="filled" routerLink="/dashboard">Go to the dashboard</a>
    </app-page-header>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotFoundPage {}
