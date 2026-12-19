import type { JobSource } from './job.model';

export const JOB_SOURCE_LABELS: Record<JobSource, string> = {
  linkedin: 'LinkedIn',
  indeed: 'Indeed',
  other: 'Other',
};

// The site and its subdomains (`www.linkedin.com`, `it.indeed.com`), never a lookalike.
const SOURCE_DOMAINS: readonly (readonly [JobSource, string])[] = [
  ['linkedin', 'linkedin.com'],
  ['indeed', 'indeed.com'],
];

/** The site a posting comes from, read from its url. Anything not recognized is `other`. */
export function detectSource(url: string | null): JobSource {
  // Lowercase and without the port: `https://WWW.LinkedIn.com:443/x` gives `www.linkedin.com`.
  const hostname = url ? URL.parse(url.trim())?.hostname : undefined;
  if (!hostname) return 'other';

  const match = SOURCE_DOMAINS.find(
    ([, domain]) => hostname === domain || hostname.endsWith(`.${domain}`),
  );
  return match?.[0] ?? 'other';
}
