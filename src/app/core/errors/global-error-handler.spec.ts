import { ErrorHandler } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { AppError } from './app-error';
import { GlobalErrorHandler } from './global-error-handler';
import { Notifier } from './notifier';

describe('GlobalErrorHandler', () => {
  const notifier = { error: vi.fn() };
  let consoleError: ReturnType<typeof vi.spyOn>;
  let handler: ErrorHandler;

  beforeEach(() => {
    notifier.error.mockClear();
    consoleError = vi.spyOn(console, 'error').mockReturnValue(undefined);
    TestBed.configureTestingModule({
      providers: [
        { provide: ErrorHandler, useClass: GlobalErrorHandler },
        { provide: Notifier, useValue: notifier },
      ],
    });
    handler = TestBed.inject(ErrorHandler);
  });

  afterEach(() => consoleError.mockRestore());

  it('logs an unexpected error but shows only a generic message', () => {
    const error = new TypeError('x is undefined');
    handler.handleError(error);

    expect(consoleError.mock.calls.flat()).toContain(error);
    expect(notifier.error).toHaveBeenCalledExactlyOnceWith(
      'Something went wrong. Please try again.',
    );
  });

  it('shows the message of an AppError', () => {
    handler.handleError(new AppError('network', 'Cannot reach the server.'));

    expect(notifier.error).toHaveBeenCalledExactlyOnceWith('Cannot reach the server.');
  });
});
