import { detectSource } from './job-source';

describe('detectSource', () => {
  it.each([
    ['https://www.linkedin.com/jobs/view/1000000001', 'linkedin'],
    ['https://linkedin.com/jobs/view/1', 'linkedin'],
    ['https://it.indeed.com/viewjob?jk=demo000000000001', 'indeed'],
    ['HTTPS://WWW.Indeed.COM/viewjob?jk=1', 'indeed'],
    ['  https://www.linkedin.com/jobs/view/1  ', 'linkedin'],
  ])('recognizes %s', (url, source) => {
    expect(detectSource(url)).toBe(source);
  });

  it.each([
    'https://careers.example.com/jobs/frontend-developer',
    'https://notlinkedin.com/jobs/1',
    'https://linkedin.com.example.org/jobs/1',
    'https://example.com/?next=https://www.linkedin.com/jobs/view/1',
  ])('does not take a lookalike or another site for a known source: %s', (url) => {
    expect(detectSource(url)).toBe('other');
  });

  it('returns other when there is no valid url', () => {
    expect(detectSource(null)).toBe('other');
    expect(detectSource('')).toBe('other');
    expect(detectSource('not a url')).toBe('other');
  });
});
