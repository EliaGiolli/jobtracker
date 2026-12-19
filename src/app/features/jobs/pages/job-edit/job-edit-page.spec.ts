import { HarnessLoader } from '@angular/cdk/testing';
import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { MatButtonHarness } from '@angular/material/button/testing';
import { MatInputHarness } from '@angular/material/input/testing';
import { provideRouter, Router, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { of } from 'rxjs';
import { AuthApi } from '../../../../core/auth/auth.api';
import { Job } from '../../data/job.model';
import { JobsApi } from '../../data/jobs.api';
import { JobEditPage } from './job-edit-page';

@Component({ template: '', changeDetection: ChangeDetectionStrategy.OnPush })
class Page {}

const JOB: Job = {
  id: 'job-1',
  title: 'Angular Developer',
  company: 'Pixel Harbor',
  url: 'https://it.indeed.com/viewjob?jk=1',
  source: 'indeed',
  status: 'applied',
  isFavorite: false,
  location: 'Turin',
  workMode: 'hybrid',
  appliedAt: '2026-12-01',
  notes: null,
  createdAt: '2026-12-01T10:00:00.000Z',
  updatedAt: '2026-12-01T10:00:00.000Z',
};

describe('JobEditPage', () => {
  const list = vi.fn<JobsApi['list']>();
  const update = vi.fn<JobsApi['update']>();
  let harness: RouterTestingHarness;
  let loader: HarnessLoader;

  beforeEach(async () => {
    list.mockReset().mockResolvedValue([JOB]);
    update.mockReset();
    TestBed.configureTestingModule({
      providers: [
        { provide: AuthApi, useValue: { user$: of({ id: 'user-1', email: 'ada@example.com' }) } },
        { provide: JobsApi, useValue: { list, update } },
        provideRouter(
          [
            { path: 'jobs/:id/edit', component: JobEditPage },
            { path: '**', component: Page },
          ],
          withComponentInputBinding(),
        ),
      ],
    });
    harness = await RouterTestingHarness.create();
    loader = TestbedHarnessEnvironment.loader(harness.fixture);
  });

  it('loads the job into the form and saves the changes', async () => {
    update.mockResolvedValue({ ...JOB, title: 'Senior Angular Developer' });
    await harness.navigateByUrl('/jobs/job-1/edit');
    await harness.fixture.whenStable();

    const [title] = await loader.getAllHarnesses(MatInputHarness);
    expect(await title.getValue()).toBe('Angular Developer');
    await title.setValue('Senior Angular Developer');
    await (await loader.getHarness(MatButtonHarness.with({ text: 'Save changes' }))).click();

    expect(update).toHaveBeenCalledExactlyOnceWith(
      'job-1',
      expect.objectContaining({ title: 'Senior Angular Developer', location: 'Turin' }),
    );
    expect(TestBed.inject(Router).url).toBe('/jobs/job-1');
  });

  it('says the job was not found when the user has no job with that id', async () => {
    await harness.navigateByUrl('/jobs/someone-else/edit');
    await harness.fixture.whenStable();

    expect(harness.routeNativeElement?.querySelector('h2')?.textContent).toBe('Job not found');
    expect(await loader.getAllHarnesses(MatInputHarness)).toEqual([]);
  });
});
