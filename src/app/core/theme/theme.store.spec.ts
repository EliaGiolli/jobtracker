import { TestBed } from '@angular/core/testing';
import { ThemeStore } from './theme.store';

const KEY = 'theme';

function colorScheme(): string {
  return document.documentElement.style.getPropertyValue('color-scheme');
}

describe('ThemeStore', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.style.removeProperty('color-scheme');
  });

  it('follows the operating system by default', () => {
    const store = TestBed.inject(ThemeStore);

    expect(store.theme()).toBe('system');
    expect(colorScheme()).toBe('light dark');
  });

  it('applies and saves the chosen theme', () => {
    const store = TestBed.inject(ThemeStore);

    store.setTheme('dark');

    expect(store.theme()).toBe('dark');
    expect(colorScheme()).toBe('dark');
    expect(JSON.parse(localStorage.getItem(KEY) ?? 'null')).toEqual({ theme: 'dark' });
  });

  it('restores the saved theme on init', () => {
    localStorage.setItem(KEY, JSON.stringify({ theme: 'light' }));

    const store = TestBed.inject(ThemeStore);

    expect(store.theme()).toBe('light');
    expect(colorScheme()).toBe('light');
  });

  it.each(['blue', 'toString'])('ignores the unknown saved theme "%s"', (theme) => {
    localStorage.setItem(KEY, JSON.stringify({ theme }));

    expect(TestBed.inject(ThemeStore).theme()).toBe('system');
  });
});
