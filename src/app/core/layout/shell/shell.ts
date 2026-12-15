import { BreakpointObserver } from '@angular/cdk/layout';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  viewChild,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatListItem, MatListItemIcon, MatListItemTitle, MatNavList } from '@angular/material/list';
import { MatMenu, MatMenuItem, MatMenuTrigger } from '@angular/material/menu';
import { MatSidenav, MatSidenavContainer, MatSidenavContent } from '@angular/material/sidenav';
import { MatToolbar } from '@angular/material/toolbar';
import { MatTooltip } from '@angular/material/tooltip';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { map } from 'rxjs';
import { AuthStore } from '../../auth/auth.store';
import { Theme, ThemeStore } from '../../theme/theme.store';
import { UserMenu } from '../user-menu/user-menu';

// Keep in sync with `expanded` in src/styles/_breakpoints.scss (Material 3 window size classes).
const EXPANDED_WINDOW = '(min-width: 840px)';

interface NavItem {
  path: string;
  label: string;
  icon: string;
}

const NAV_ITEMS: readonly NavItem[] = [
  { path: '/dashboard', label: 'Dashboard', icon: 'dashboard' },
  { path: '/jobs', label: 'Jobs', icon: 'work' },
];

const THEME_OPTIONS: Record<Theme, { label: string; icon: string }> = {
  system: { label: 'System', icon: 'brightness_auto' },
  light: { label: 'Light', icon: 'light_mode' },
  dark: { label: 'Dark', icon: 'dark_mode' },
};

/**
 * App frame: top app bar, navigation drawer and the main content area (projected).
 * On expanded windows the drawer stays open beside the content; on smaller ones it is a
 * modal drawer opened from the menu button.
 * Visitors who are not signed in see no navigation: every page in it needs a user.
 */
@Component({
  selector: 'app-shell',
  imports: [
    MatIcon,
    MatIconButton,
    MatListItem,
    MatListItemIcon,
    MatListItemTitle,
    MatMenu,
    MatMenuItem,
    MatMenuTrigger,
    MatNavList,
    MatSidenav,
    MatSidenavContainer,
    MatSidenavContent,
    MatToolbar,
    MatTooltip,
    RouterLink,
    RouterLinkActive,
    UserMenu,
  ],
  templateUrl: './shell.html',
  styleUrl: './shell.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Shell {
  private readonly breakpointObserver = inject(BreakpointObserver);
  private readonly router = inject(Router);
  protected readonly themeStore = inject(ThemeStore);
  protected readonly isAuthenticated = inject(AuthStore).isAuthenticated;

  /** Undefined while nobody is signed in. */
  protected readonly sidenav = viewChild(MatSidenav);

  protected readonly navItems = NAV_ITEMS;
  protected readonly themes: readonly Theme[] = ['system', 'light', 'dark'];
  protected readonly themeOptions = THEME_OPTIONS;
  protected readonly currentTheme = computed(() => THEME_OPTIONS[this.themeStore.theme()]);

  protected readonly isExpanded = toSignal(
    this.breakpointObserver.observe(EXPANDED_WINDOW).pipe(map((state) => state.matches)),
    // Start with the real value, so the drawer does not flash closed on wide screens.
    { initialValue: this.breakpointObserver.isMatched(EXPANDED_WINDOW) },
  );

  constructor() {
    // Guards run only on navigation, so they miss a session that ends while a page is open: the
    // user signs out, here or in another tab, or the session expires.
    let wasAuthenticated = false;
    effect(() => {
      const isAuthenticated = this.isAuthenticated();
      if (wasAuthenticated && !isAuthenticated) {
        void this.router.navigateByUrl('/login');
      }
      wasAuthenticated = isAuthenticated;
    });
  }

  // The modal drawer covers the page, so it closes after a link is chosen.
  protected closeIfModal(): void {
    if (!this.isExpanded()) {
      void this.sidenav()?.close();
    }
  }
}
