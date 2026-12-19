import { Routes } from '@angular/router';

// Loaded only when a jobs url is opened. The auth guard sits on the parent route in app.routes.ts.
export const JOBS_ROUTES: Routes = [
  {
    path: '',
    title: 'Jobs | JobTracker',
    loadComponent: () => import('./pages/jobs-page').then((m) => m.JobsPage),
  },
];
