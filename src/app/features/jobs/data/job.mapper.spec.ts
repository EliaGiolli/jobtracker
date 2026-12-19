import { JobRow, toJob, toJobDraft, toJobRow } from './job.mapper';
import { EMPTY_JOB_DRAFT, JobDraft } from './job.model';

const ROW: JobRow = {
  id: '6f1c2a0e-0000-4000-8000-000000000001',
  title: 'Angular Developer',
  company: 'Pixel Harbor',
  url: 'https://www.linkedin.com/jobs/view/1',
  source: 'linkedin',
  status: 'applied',
  is_favorite: true,
  location: 'Turin',
  work_mode: 'hybrid',
  applied_at: '2026-12-01',
  notes: 'Sent with a cover letter.',
  created_at: '2026-11-30T09:15:00.000Z',
  updated_at: '2026-12-01T10:00:00.000Z',
};

const DRAFT: JobDraft = {
  title: 'Angular Developer',
  company: 'Pixel Harbor',
  url: '',
  status: 'saved',
  location: '',
  workMode: '',
  appliedAt: '',
  notes: '',
};

describe('job mapper', () => {
  it('turns a database row into a job with camelCase fields', () => {
    expect(toJob(ROW)).toEqual({
      id: ROW.id,
      title: 'Angular Developer',
      company: 'Pixel Harbor',
      url: 'https://www.linkedin.com/jobs/view/1',
      source: 'linkedin',
      status: 'applied',
      isFavorite: true,
      location: 'Turin',
      workMode: 'hybrid',
      appliedAt: '2026-12-01',
      notes: 'Sent with a cover letter.',
      createdAt: '2026-11-30T09:15:00.000Z',
      updatedAt: '2026-12-01T10:00:00.000Z',
    });
  });

  it('stores empty optional fields as null', () => {
    expect(toJobRow({ ...DRAFT, location: '   ', notes: '\n' })).toEqual({
      title: 'Angular Developer',
      company: 'Pixel Harbor',
      url: null,
      source: 'other',
      status: 'saved',
      location: null,
      work_mode: null,
      applied_at: null,
      notes: null,
    });
  });

  it('trims the text the user typed and detects the source from the url', () => {
    const row = toJobRow({
      ...DRAFT,
      title: '  Angular Developer ',
      url: ' https://it.indeed.com/viewjob?jk=1 ',
      workMode: 'remote',
      appliedAt: '2026-12-01',
      notes: '  First line\nSecond line  ',
    });

    expect(row).toMatchObject({
      title: 'Angular Developer',
      url: 'https://it.indeed.com/viewjob?jk=1',
      source: 'indeed',
      work_mode: 'remote',
      applied_at: '2026-12-01',
      notes: 'First line\nSecond line',
    });
  });

  it('fills the edit form with a saved job, and with empty text where it has no value', () => {
    expect(toJobDraft(toJob(ROW))).toEqual({
      title: 'Angular Developer',
      company: 'Pixel Harbor',
      url: 'https://www.linkedin.com/jobs/view/1',
      status: 'applied',
      location: 'Turin',
      workMode: 'hybrid',
      appliedAt: '2026-12-01',
      notes: 'Sent with a cover letter.',
    });

    const empty = toJob({
      ...ROW,
      url: null,
      location: null,
      work_mode: null,
      applied_at: null,
      notes: null,
    });
    expect(toJobDraft(empty)).toEqual({
      ...EMPTY_JOB_DRAFT,
      title: ROW.title,
      company: ROW.company,
      status: 'applied',
    });
  });
});
