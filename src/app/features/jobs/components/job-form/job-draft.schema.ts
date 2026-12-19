import { maxLength, pattern, required, schema } from '@angular/forms/signals';
import type { JobDraft } from '../../data/job.model';

// At least one character that is not a space, like `~ '\S'` in the database.
const NOT_BLANK = /\S/;
// Like the database check, with the spaces around it that the mapper trims.
const HTTP_URL = /^\s*https?:\/\/\S+\s*$/i;

/**
 * The validation of the job form. It repeats the `CHECK` constraints of `jobs`, so the user
 * learns about a problem before the request; the database still checks everything.
 * `pattern` ignores an empty value: `required` reports that one.
 */
export const jobDraftSchema = schema<JobDraft>((path) => {
  required(path.title, { message: 'Enter the job title.' });
  pattern(path.title, NOT_BLANK, { message: 'Enter the job title.' });
  maxLength(path.title, 200, { message: 'Use at most 200 characters.' });

  required(path.company, { message: 'Enter the company name.' });
  pattern(path.company, NOT_BLANK, { message: 'Enter the company name.' });
  maxLength(path.company, 200, { message: 'Use at most 200 characters.' });

  pattern(path.url, HTTP_URL, {
    message: 'Enter the full link, starting with https://.',
  });
  maxLength(path.url, 2048, { message: 'Use at most 2048 characters.' });

  maxLength(path.location, 200, { message: 'Use at most 200 characters.' });
  maxLength(path.notes, 10000, { message: 'Use at most 10,000 characters.' });
});
