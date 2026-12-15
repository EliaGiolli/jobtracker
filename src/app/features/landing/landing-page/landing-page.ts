import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Hero } from '../hero/hero';
import { Highlights } from '../highlights/highlights';
import { LinkErrorNotice } from '../link-error-notice/link-error-notice';

/** Public home page. Signed-in users never see it: `guestGuard` sends them to the dashboard. */
@Component({
  selector: 'app-landing-page',
  imports: [Hero, Highlights, LinkErrorNotice],
  template: `
    <app-link-error-notice />
    <app-hero />
    <app-highlights />
  `,
  styles: `
    :host {
      display: block;
      max-width: 60rem;
      margin-inline: auto;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LandingPage {}
