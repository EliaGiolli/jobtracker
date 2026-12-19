import { HarnessLoader } from '@angular/cdk/testing';
import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { MatButtonHarness } from '@angular/material/button/testing';
import { MatInputHarness } from '@angular/material/input/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { of } from 'rxjs';
import { AuthApi } from '../../../../core/auth/auth.api';
import { AppError } from '../../../../core/errors/app-error';
import { Confirmer } from '../../../../shared/ui/confirm-dialog/confirmer';
import { Job } from '../../data/job.model';
import { JobsApi } from '../../data/jobs.api';
import { unsavedChangesGuard } from '../../guards/unsaved-changes.guard';
import { JobCreatePage } from './job-create-page';

@Component({ template: '', changeDetection: ChangeDetectionStrategy.OnPush })
class Page {}

const JOB: Job = {
  id: 'job-1',
  title: 'Angular Developer',
  company: 'Pixel Harbor',
  url: null,
  source: 'other',
  status: 'saved',
  isFavorite: false,
  location: null,
  workMode: null,
  appliedAt: null,
  notes: null,
  createdAt: '2026-12-01T10:00:00.000Z',
  updatedAt: '2026-12-01T10:00:00.000Z',
};

describe('JobCreatePage', () => {
  const create = vi.fn<JobsApi['create']>();
  let harness: RouterTestingHarness;
  let loader: HarnessLoader;
  const ask = vi.fn<Confirmer['ask']>();

  beforeEach(async () => {
    create.mockReset();
    ask.mockReset().mockResolvedValue(true);
    TestBed.configureTestingModule({
      providers: [
        { provide: AuthApi, useValue: { user$: of({ id: 'user-1', email: 'ada@example.com' }) } },
        { provide: JobsApi, useValue: { create } },
        { provide: Confirmer, useValue: { ask } },
        provideRouter([
          { path: 'jobs/new', component: JobCreatePage, canDeactivate: [unsavedChangesGuard] },
          { path: '**', component: Page },
        ]),
      ],
    });
    harness = await RouterTestingHarness.create('/jobs/new');
    loader = TestbedHarnessEnvironment.loader(harness.fixture);
  });

  async function fillAndSave(): Promise<void> {
    const [title, company] = await loader.getAllHarnesses(MatInputHarness);
    await title.setValue('Angular Developer');
    await company.setValue('Pixel Harbor');
    await (await loader.getHarness(MatButtonHarness.with({ text: 'Save job' }))).click();
  }

  it('saves the job and opens it without asking about unsaved changes', async () => {
    create.mockResolvedValue(JOB);

    await fillAndSave();

    expect(create).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({ title: 'Angular Developer', company: 'Pixel Harbor' }),
    );
    expect(TestBed.inject(Router).url).toBe('/jobs/job-1');
    expect(ask).not.toHaveBeenCalled();
  });

  it('stays on the page and shows why saving failed', async () => {
    create.mockRejectedValue(new AppError('network', 'Cannot reach the server.'));

    await fillAndSave();

    const alert = harness.routeNativeElement?.querySelector('[role="alert"]');
    expect(alert?.textContent).toBe('Cannot reach the server.');
    expect(TestBed.inject(Router).url).toBe('/jobs/new');
  });
});
