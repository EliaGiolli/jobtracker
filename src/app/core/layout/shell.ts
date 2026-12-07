import { BreakpointObserver } from '@angular/cdk/layout';
import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatMenu, MatMenuItem, MatMenuTrigger } from '@angular/material/menu';
import { MatSidenav, MatSidenavContainer, MatSidenavContent } from '@angular/material/sidenav';
import { MatToolbar } from '@angular/material/toolbar';
import { MatTooltip } from '@angular/material/tooltip';
import { map } from 'rxjs';
import { Theme, ThemeStore } from '../theme/theme.store';

// Keep in sync with `expanded` in src/styles/_breakpoints.scss (Material 3 window size classes).
const EXPANDED_WINDOW = '(min-width: 840px)';

const THEME_OPTIONS: Record<Theme, { label: string; icon: string }> = {
  system: { label: 'System', icon: 'brightness_auto' },
  light: { label: 'Light', icon: 'light_mode' },
  dark: { label: 'Dark', icon: 'dark_mode' },
};

/**
 * App frame: top app bar, navigation drawer and the main content area (projected).
 * On expanded windows the drawer stays open beside the content; on smaller ones it is a
 * modal drawer opened from the menu button.
 */
@Component({
  selector: 'app-shell',
  imports: [
    MatIcon,
    MatIconButton,
    MatMenu,
    MatMenuItem,
    MatMenuTrigger,
    MatSidenav,
    MatSidenavContainer,
    MatSidenavContent,
    MatToolbar,
    MatTooltip,
  ],
  templateUrl: './shell.html',
  styleUrl: './shell.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Shell {
  private readonly breakpointObserver = inject(BreakpointObserver);
  protected readonly themeStore = inject(ThemeStore);

  protected readonly themes: readonly Theme[] = ['system', 'light', 'dark'];
  protected readonly themeOptions = THEME_OPTIONS;
  protected readonly currentTheme = computed(() => THEME_OPTIONS[this.themeStore.theme()]);

  protected readonly isExpanded = toSignal(
    this.breakpointObserver.observe(EXPANDED_WINDOW).pipe(map((state) => state.matches)),
    // Start with the real value, so the drawer does not flash closed on wide screens.
    { initialValue: this.breakpointObserver.isMatched(EXPANDED_WINDOW) },
  );
}
