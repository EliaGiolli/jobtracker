import { Routes } from '@angular/router';

// Every page is lazy loaded, so its code is downloaded only when the route is visited.
export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
  {
    path: 'dashboard',
    title: 'Dashboard | JobTracker',
    loadComponent: () =>
      import('./features/dashboard/pages/dashboard-page').then((m) => m.DashboardPage),
  },
  {
    path: 'jobs',
    title: 'Jobs | JobTracker',
    loadComponent: () => import('./features/jobs/pages/jobs-page').then((m) => m.JobsPage),
  },
  {
    path: '**',
    title: 'Page not found | JobTracker',
    loadComponent: () => import('./core/layout/not-found-page').then((m) => m.NotFoundPage),
  },
];
