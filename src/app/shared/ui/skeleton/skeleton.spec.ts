import { TestBed } from '@angular/core/testing';
import { Skeleton } from './skeleton';

describe('Skeleton', () => {
  it('renders three lines by default', async () => {
    const fixture = TestBed.createComponent(Skeleton);
    await fixture.whenStable();

    expect((fixture.nativeElement as HTMLElement).querySelectorAll('.line')).toHaveLength(3);
  });

  it('renders the requested number of lines', async () => {
    const fixture = TestBed.createComponent(Skeleton);
    fixture.componentRef.setInput('lines', 5);
    await fixture.whenStable();

    expect((fixture.nativeElement as HTMLElement).querySelectorAll('.line')).toHaveLength(5);
  });

  it('is hidden from screen readers', async () => {
    const fixture = TestBed.createComponent(Skeleton);
    await fixture.whenStable();

    expect((fixture.nativeElement as HTMLElement).getAttribute('aria-hidden')).toBe('true');
  });
});
