import { TestBed } from '@angular/core/testing';
import { Title } from '@angular/platform-browser';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { of } from 'rxjs';
import { AuthApi } from '../../../../core/auth/auth.api';
import { Job } from '../../data/job.model';
import { JobsApi } from '../../data/jobs.api';
import { JobDetailPage } from './job-detail-page';

const JOB: Job = {
  id: 'job-1',
  title: 'Junior Software Engineer',
  company: 'Northwind Robotics',
  url: 'https://www.linkedin.com/jobs/view/1000000003',
  source: 'linkedin',
  status: 'interview',
  isFavorite: true,
  location: 'Milan',
  workMode: 'hybrid',
  appliedAt: '2026-12-06',
  notes: 'First call done.\nNext: technical interview.',
  createdAt: '2026-12-04T10:00:00.000Z',
  updatedAt: '2026-12-06T10:00:00.000Z',
};

const BARE_JOB: Job = {
  ...JOB,
  id: 'job-2',
  url: null,
  source: 'other',
  location: null,
  workMode: null,
  appliedAt: null,
  notes: null,
};

describe('JobDetailPage', () => {
  let harness: RouterTestingHarness;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      providers: [
        { provide: AuthApi, useValue: { user$: of({ id: 'user-1', email: 'ada@example.com' }) } },
        { provide: JobsApi, useValue: { list: vi.fn().mockResolvedValue([JOB, BARE_JOB]) } },
        provideRouter(
          [{ path: 'jobs/:id', component: JobDetailPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    harness = await RouterTestingHarness.create();
  });

  async function open(url: string): Promise<HTMLElement> {
    await harness.navigateByUrl(url);
    await harness.fixture.whenStable();
    const element = harness.routeNativeElement;
    if (!element) throw new Error('No page rendered');
    return element;
  }

  function facts(element: HTMLElement): Record<string, string> {
    const entries = [...element.querySelectorAll('.fact')].map((fact) => [
      fact.querySelector('dt')?.textContent?.trim() ?? '',
      fact.querySelector('dd')?.textContent?.replace(/\s+/g, ' ').trim() ?? '',
    ]);
    return Object.fromEntries(entries);
  }

  it('shows everything saved about the job and names the browser tab after it', async () => {
    const element = await open('/jobs/job-1');

    expect(element.querySelector('h1')?.textContent).toBe('Junior Software Engineer');
    expect(facts(element)).toMatchObject({
      Status: 'forum Interview',
      Location: 'Milan',
      'Work mode': 'Hybrid',
      'Applied on': 'Dec 6, 2026',
      'Saved on': 'Dec 4, 2026',
    });
    const posting = element.querySelector<HTMLAnchorElement>('.posting-link');
    expect(posting?.href).toBe(JOB.url);
    expect(posting?.rel).toBe('noopener noreferrer');
    expect(posting?.textContent).toContain('View on LinkedIn');
    expect(element.querySelector('.notes-text')?.textContent).toBe(JOB.notes);
    expect(element.querySelector('a[href="/jobs/job-1/edit"]')).not.toBeNull();
    expect(TestBed.inject(Title).getTitle()).toBe('Junior Software Engineer | JobTracker');
  });

  it('says what is missing about a job saved with the required fields only', async () => {
    const element = await open('/jobs/job-2');

    expect(facts(element)).toMatchObject({
      Location: 'Not specified',
      'Work mode': 'Not specified',
      Posting: 'No link saved',
      'Applied on': 'Not applied yet',
    });
    expect(element.querySelector('.notes-empty')).not.toBeNull();
  });

  it('says the job was not found when the user has no job with that id', async () => {
    const element = await open('/jobs/someone-else');

    expect(element.querySelector('h2')?.textContent).toBe('Job not found');
    expect(element.querySelector('.facts')).toBeNull();
  });
});
