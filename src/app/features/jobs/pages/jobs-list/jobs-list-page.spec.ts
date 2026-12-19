import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { AuthApi } from '../../../../core/auth/auth.api';
import { AppError } from '../../../../core/errors/app-error';
import { Job } from '../../data/job.model';
import { JobsApi } from '../../data/jobs.api';
import { JobsListPage } from './jobs-list-page';

function job(id: string, title: string): Job {
  return {
    id,
    title,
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
}

describe('JobsListPage', () => {
  const list = vi.fn<JobsApi['list']>();

  function setup(): { fixture: ComponentFixture<JobsListPage>; element: HTMLElement } {
    TestBed.configureTestingModule({
      providers: [
        { provide: AuthApi, useValue: { user$: of({ id: 'user-1', email: 'ada@example.com' }) } },
        { provide: JobsApi, useValue: { list } },
        provideRouter([]),
      ],
    });
    const fixture = TestBed.createComponent(JobsListPage);
    return { fixture, element: fixture.nativeElement };
  }

  beforeEach(() => list.mockReset());

  it('shows a loading state, then one card per job', async () => {
    let resolve: (jobs: Job[]) => void = () => undefined;
    list.mockReturnValue(new Promise((r) => (resolve = r)));
    const { fixture, element } = setup();
    fixture.detectChanges();
    expect(element.querySelector('[role="status"]')?.textContent).toContain('Loading your jobs');

    // A promise made by hand is not a task that Angular waits for: wait for the cards instead.
    resolve([job('a', 'Angular Developer'), job('b', 'Web Developer')]);
    await vi.waitFor(() => expect(element.querySelector('app-job-card')).not.toBeNull());

    expect(element.querySelector('[role="status"]')).toBeNull();
    const titles = [...element.querySelectorAll('app-job-card h2')].map((h) =>
      h.textContent?.trim(),
    );
    expect(titles).toEqual(['Angular Developer', 'Web Developer']);
  });

  it('invites the user to add a first job when there are none', async () => {
    list.mockResolvedValue([]);
    const { fixture, element } = setup();
    await fixture.whenStable();

    expect(element.querySelector('app-empty-state h2')?.textContent).toBe('No jobs yet');
    expect(element.querySelector('app-empty-state a')?.getAttribute('href')).toBe('/jobs/new');
  });

  it('explains a failed load and tries again on request', async () => {
    list.mockRejectedValueOnce(new AppError('network', 'Cannot reach the server.'));
    list.mockResolvedValueOnce([job('a', 'Angular Developer')]);
    const { fixture, element } = setup();
    await fixture.whenStable();
    expect(element.querySelector('[role="alert"] p')?.textContent).toBe('Cannot reach the server.');

    element.querySelector<HTMLButtonElement>('[role="alert"] button')?.click();
    await fixture.whenStable();

    expect(element.querySelector('[role="alert"]')).toBeNull();
    expect(element.querySelectorAll('app-job-card')).toHaveLength(1);
  });
});
