import { Routes } from '@angular/router';
import { unsavedChangesGuard } from './guards/unsaved-changes.guard';

// Loaded only when a jobs url is opened. The auth guard sits on the parent route in app.routes.ts.
export const JOBS_ROUTES: Routes = [
  {
    path: '',
    title: 'Jobs | JobTracker',
    loadComponent: () => import('./pages/jobs-list/jobs-list-page').then((m) => m.JobsListPage),
  },
  {
    path: 'new',
    title: 'Add a job | JobTracker',
    canDeactivate: [unsavedChangesGuard],
    loadComponent: () => import('./pages/job-create/job-create-page').then((m) => m.JobCreatePage),
  },
  {
    path: ':id',
    title: 'Job | JobTracker',
    loadComponent: () => import('./pages/job-detail/job-detail-page').then((m) => m.JobDetailPage),
  },
  {
    path: ':id/edit',
    title: 'Edit job | JobTracker',
    canDeactivate: [unsavedChangesGuard],
    loadComponent: () => import('./pages/job-edit/job-edit-page').then((m) => m.JobEditPage),
  },
];
