import { AuthApiError, AuthRetryableFetchError } from '@supabase/supabase-js';
import { AppError, toAppError } from './app-error';

describe('toAppError', () => {
  it('maps a known auth error and keeps the original as cause', () => {
    const original = new AuthApiError('Invalid login credentials', 400, 'invalid_credentials');
    const error = toAppError(original);

    expect(error).toBeInstanceOf(AppError);
    expect(error.kind).toBe('auth');
    expect(error.message).toBe('Wrong email or password.');
    expect(error.cause).toBe(original);
    // Mapping twice must not lose the first result.
    expect(toAppError(error)).toBe(error);
  });

  it('explains that Supabase cannot write to an address', () => {
    const error = toAppError(
      new AuthApiError('Email address not authorized', 400, 'email_address_not_authorized'),
    );

    expect(error.kind).toBe('forbidden');
    expect(error.message).toBe('We cannot send emails to this address yet.');
  });

  it('explains that a test domain is refused, not that the address is misspelled', () => {
    const error = toAppError(
      new AuthApiError('Email address is invalid', 400, 'email_address_invalid'),
    );

    expect(error.kind).toBe('validation');
    expect(error.message).toContain('test domains like example.com do not work');
  });

  it('maps a database error, which is a plain object', () => {
    const error = toAppError({
      code: '23505',
      message: 'duplicate key value violates unique constraint "tags_slug_key"',
      details: '',
      hint: null,
    });

    expect(error.kind).toBe('conflict');
    expect(error.message).toBe('This item already exists.');
  });

  it('recognizes a missing connection from both auth and database', () => {
    const auth = new AuthRetryableFetchError('Failed to fetch', 0);
    const database = { code: '', message: 'TypeError: Failed to fetch', details: '', hint: '' };

    expect(toAppError(auth).kind).toBe('network');
    expect(toAppError(database).kind).toBe('network');
  });

  it('hides the technical text of unknown errors', () => {
    for (const original of [
      { code: 'XX000', message: 'internal details' },
      { code: 'toString', message: 'internal details' },
      new TypeError('internal details'),
      'internal details',
      null,
    ]) {
      const error = toAppError(original);
      expect(error.kind).toBe('unknown');
      expect(error.message).toBe('Something went wrong. Please try again.');
    }
  });
});
