import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MatIcon } from '@angular/material/icon';

interface Highlight {
  icon: string;
  heading: string;
  text: string;
}

const HIGHLIGHTS: readonly Highlight[] = [
  {
    icon: 'timeline',
    heading: 'Follow every step',
    text: 'Move each application from saved to applied, interview and offer.',
  },
  {
    icon: 'sell',
    heading: 'Organize it your way',
    text: 'Create your own categories and colors, and mark your favorites.',
  },
  {
    icon: 'filter_list',
    heading: 'Find it again',
    text: 'Combine filters and keep them in the address, ready to bookmark.',
  },
];

/** What the app offers, as a short list of cards. */
@Component({
  selector: 'app-highlights',
  imports: [MatIcon],
  templateUrl: './highlights.html',
  styleUrl: './highlights.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Highlights {
  protected readonly highlights = HIGHLIGHTS;
}
