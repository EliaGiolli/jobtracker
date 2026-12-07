import { TestBed } from '@angular/core/testing';
import { patchState, signalStore, withMethods, withState } from '@ngrx/signals';
import { withLocalStorage } from './with-local-storage';

interface CounterState {
  count: number;
}

const KEY = 'test-counter';

function isCounterState(value: unknown): value is CounterState {
  return (
    typeof value === 'object' &&
    value !== null &&
    'count' in value &&
    typeof value.count === 'number'
  );
}

// A minimal store, so the feature is tested without depending on a real one.
const CounterStore = signalStore(
  withState<CounterState>({ count: 0 }),
  withLocalStorage(KEY, isCounterState),
  withMethods((store) => ({
    increment(): void {
      patchState(store, { count: store.count() + 1 });
    },
  })),
);

function createStore() {
  TestBed.configureTestingModule({ providers: [CounterStore] });
  return TestBed.inject(CounterStore);
}

describe('withLocalStorage', () => {
  beforeEach(() => localStorage.clear());

  it('restores the saved state on init', () => {
    localStorage.setItem(KEY, JSON.stringify({ count: 5 }));

    expect(createStore().count()).toBe(5);
  });

  it('saves the state after every change', () => {
    const store = createStore();

    store.increment();

    expect(JSON.parse(localStorage.getItem(KEY) ?? 'null')).toEqual({ count: 1 });
  });

  it.each([
    ['corrupted JSON', '{not json'],
    ['data with the wrong shape', JSON.stringify({ count: 'five' })],
  ])('keeps the initial state when the saved value is %s', (_, saved) => {
    localStorage.setItem(KEY, saved);

    expect(createStore().count()).toBe(0);
  });
});
