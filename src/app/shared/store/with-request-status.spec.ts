import { TestBed } from '@angular/core/testing';
import { patchState, signalStore, withMethods, withState } from '@ngrx/signals';
import { AppError } from '../../core/errors/app-error';
import { setError, setFulfilled, setPending, withRequestStatus } from './with-request-status';

// A minimal store, so the feature is tested without depending on a real one.
const ItemsStore = signalStore(
  withState<{ items: string[] }>({ items: [] }),
  withRequestStatus(),
  withMethods((store) => ({
    start: () => patchState(store, setPending()),
    succeed: (items: string[]) => patchState(store, { items }, setFulfilled()),
    fail: (error: unknown) => patchState(store, setError(error)),
  })),
);

describe('withRequestStatus', () => {
  function setup() {
    return TestBed.configureTestingModule({ providers: [ItemsStore] }).inject(ItemsStore);
  }

  it('starts idle', () => {
    const store = setup();

    expect(store.requestStatus()).toBe('idle');
    expect(store.isPending()).toBe(false);
    expect(store.isFulfilled()).toBe(false);
    expect(store.error()).toBeNull();
  });

  it('goes from pending to fulfilled together with the data', () => {
    const store = setup();

    store.start();
    expect(store.isPending()).toBe(true);

    store.succeed(['a']);
    expect(store.isPending()).toBe(false);
    expect(store.isFulfilled()).toBe(true);
    expect(store.items()).toEqual(['a']);
  });

  it('exposes the error as plain data and clears it on retry', () => {
    const store = setup();

    store.start();
    store.fail(new AppError('not-found', 'This item does not exist.'));
    expect(store.isPending()).toBe(false);
    expect(store.error()).toStrictEqual({
      kind: 'not-found',
      message: 'This item does not exist.',
    });

    store.start();
    expect(store.error()).toBeNull();
  });

  it('never exposes the text of a technical error', () => {
    const store = setup();

    store.fail(new TypeError('x is undefined'));
    expect(store.error()).toStrictEqual({
      kind: 'unknown',
      message: 'Something went wrong. Please try again.',
    });
  });
});
