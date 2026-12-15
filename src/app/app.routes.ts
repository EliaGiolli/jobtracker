import { Routes } from '@angular/router';
import { authGuard, guestGuard } from './core/auth/auth.guards';

// Every page is lazy loaded, so its code is downloaded only when the route is visited.
export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    title: 'JobTracker | Keep every job application in one place',
    canActivate: [guestGuard],
    loadComponent: () =>
      import('./features/landing/landing-page/landing-page').then((m) => m.LandingPage),
  },
  {
    path: 'login',
    title: 'Sign in | JobTracker',
    canActivate: [guestGuard],
    loadComponent: () => import('./features/auth/pages/login/login-page').then((m) => m.LoginPage),
  },
  {
    path: 'register',
    title: 'Create an account | JobTracker',
    canActivate: [guestGuard],
    loadComponent: () =>
      import('./features/auth/pages/register/register-page').then((m) => m.RegisterPage),
  },
  {
    path: 'dashboard',
    title: 'Dashboard | JobTracker',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/dashboard/pages/dashboard-page').then((m) => m.DashboardPage),
  },
  {
    path: 'jobs',
    title: 'Jobs | JobTracker',
    canActivate: [authGuard],
    loadComponent: () => import('./features/jobs/pages/jobs-page').then((m) => m.JobsPage),
  },
  {
    path: '**',
    title: 'Page not found | JobTracker',
    loadComponent: () =>
      import('./core/layout/not-found/not-found-page').then((m) => m.NotFoundPage),
  },
];
