import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Job } from '../../data/job.model';
import { JobCard } from './job-card';

const JOB: Job = {
  id: 'job-1',
  title: 'Angular Developer',
  company: 'Pixel Harbor',
  url: 'https://www.linkedin.com/jobs/view/1',
  source: 'linkedin',
  status: 'applied',
  isFavorite: false,
  location: 'Turin',
  workMode: 'hybrid',
  appliedAt: '2026-12-01',
  notes: null,
  createdAt: '2026-11-28T10:00:00.000Z',
  updatedAt: '2026-12-01T10:00:00.000Z',
};

describe('JobCard', () => {
  function render(job: Job): HTMLElement {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(JobCard);
    fixture.componentRef.setInput('job', job);
    fixture.detectChanges();
    return fixture.nativeElement;
  }

  it('links the title to the detail page and shows the main facts', () => {
    const element = render(JOB);

    const title = element.querySelector<HTMLAnchorElement>('h2 a');
    expect(title?.textContent?.trim()).toBe('Angular Developer');
    expect(title?.getAttribute('href')).toBe('/jobs/job-1');
    expect(element.querySelector('.company')?.textContent).toBe('Pixel Harbor');
    expect(element.querySelector('.details')?.textContent).toBe('Turin · Hybrid');
    expect(element.querySelector('app-status-badge')?.textContent).toContain('Applied');
    expect(element.querySelector('.date')?.textContent?.trim()).toBe('Applied on Dec 1, 2026');
  });

  it('opens the posting in a new tab, safely, with a label that names the site', () => {
    const link = render(JOB).querySelector<HTMLAnchorElement>('a[target="_blank"]');

    expect(link?.href).toBe('https://www.linkedin.com/jobs/view/1');
    expect(link?.rel).toBe('noopener noreferrer');
    expect(link?.getAttribute('aria-label')).toBe('Open the posting on LinkedIn (new tab)');
  });

  it('shows only what is known about a job saved with the required fields', () => {
    const element = render({
      ...JOB,
      url: null,
      source: 'other',
      status: 'saved',
      location: null,
      workMode: null,
      appliedAt: null,
    });

    expect(element.querySelector('a[target="_blank"]')).toBeNull();
    expect(element.querySelector('.details')).toBeNull();
    expect(element.querySelector('.date')?.textContent?.trim()).toBe('Saved on Nov 28, 2026');
  });
});
