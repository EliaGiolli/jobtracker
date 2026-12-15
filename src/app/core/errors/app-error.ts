/** What went wrong, for code that has to decide (for example `not-found` shows the 404 page). */
export type AppErrorKind =
  | 'network'
  | 'auth'
  | 'forbidden'
  | 'not-found'
  | 'conflict'
  | 'validation'
  | 'rate-limit'
  | 'unknown';

/** The only error type that stores and components see. `message` is safe to show to the user. */
export class AppError extends Error {
  override readonly name = 'AppError';

  constructor(
    readonly kind: AppErrorKind,
    message: string,
    /** The original error, kept for debugging. */
    cause?: unknown,
  ) {
    super(message, { cause });
  }
}

type ErrorEntry = readonly [kind: AppErrorKind, message: string];

const NETWORK: ErrorEntry = [
  'network',
  'Cannot reach the server. Check your connection and try again.',
];
const UNKNOWN: ErrorEntry = ['unknown', 'Something went wrong. Please try again.'];
const SESSION_EXPIRED: ErrorEntry = ['auth', 'Your session has expired. Please sign in again.'];
const EMAIL_TAKEN: ErrorEntry = ['conflict', 'An account with this email already exists.'];
const INVALID_DATA: ErrorEntry = ['validation', 'Some of the data is not valid.'];

// Only the codes the app can meet; everything else falls back to UNKNOWN.
// Auth: https://supabase.com/docs/guides/auth/debugging/error-codes
// Database: https://supabase.com/docs/guides/api/rest/postgrest-error-codes
const ERRORS_BY_CODE: Record<string, ErrorEntry> = {
  // Supabase Auth
  invalid_credentials: ['auth', 'Wrong email or password.'],
  email_not_confirmed: ['auth', 'Confirm your email address before signing in.'],
  session_expired: SESSION_EXPIRED,
  session_not_found: SESSION_EXPIRED,
  refresh_token_not_found: SESSION_EXPIRED,
  user_already_exists: EMAIL_TAKEN,
  email_exists: EMAIL_TAKEN,
  weak_password: ['validation', 'This password is too weak. Choose a stronger one.'],
  // The address is well formed, but Supabase refuses example and test domains.
  email_address_invalid: [
    'validation',
    'We cannot accept this email address. Use a real one: test domains like example.com do not work.',
  ],
  // Without a custom SMTP server, Supabase writes only to the members of the project's team.
  email_address_not_authorized: ['forbidden', 'We cannot send emails to this address yet.'],
  over_request_rate_limit: ['rate-limit', 'Too many attempts. Wait a few minutes and try again.'],
  over_email_send_rate_limit: ['rate-limit', 'Too many emails sent. Wait a while and try again.'],
  signup_disabled: ['forbidden', 'New sign-ups are currently disabled.'],

  // PostgREST
  PGRST116: ['not-found', 'This item does not exist.'],
  PGRST301: SESSION_EXPIRED,
  PGRST303: SESSION_EXPIRED,

  // Postgres
  '23505': ['conflict', 'This item already exists.'], // unique_violation
  '23502': INVALID_DATA, // not_null_violation
  '23503': INVALID_DATA, // foreign_key_violation
  '23514': INVALID_DATA, // check_violation
  '22P02': INVALID_DATA, // invalid_text_representation
  '42501': ['forbidden', 'You do not have permission to do this.'], // insufficient_privilege
};

/** Turns any error, from Supabase or not, into an `AppError` with a readable message. */
export function toAppError(error: unknown): AppError {
  if (error instanceof AppError) return error;

  const [kind, message] = findEntry(error);
  return new AppError(kind, message, error);
}

// Reads the fields instead of using `instanceof`: database errors are plain objects.
function findEntry(error: unknown): ErrorEntry {
  const code = readString(error, 'code');

  if (isNetworkError(error, code)) return NETWORK;
  // hasOwn, so that a code like 'toString' does not match an inherited name.
  if (code !== undefined && Object.hasOwn(ERRORS_BY_CODE, code)) return ERRORS_BY_CODE[code];
  return UNKNOWN;
}

function isNetworkError(error: unknown, code: string | undefined): boolean {
  // Auth: no connection, or the server answered with a 5xx.
  if (readString(error, 'name') === 'AuthRetryableFetchError') return true;
  // Database: a failed `fetch` has an empty code and the text of its TypeError.
  return code === '' && (readString(error, 'message') ?? '').startsWith('TypeError:');
}

function readString(error: unknown, key: 'code' | 'name' | 'message'): string | undefined {
  if (typeof error !== 'object' || error === null) return undefined;
  const value = (error as Partial<Record<typeof key, unknown>>)[key];
  return typeof value === 'string' ? value : undefined;
}
