import { TestBed } from '@angular/core/testing';
import { StatusBadge } from './status-badge';

describe('StatusBadge', () => {
  function render(status: 'saved' | 'offer') {
    const fixture = TestBed.createComponent(StatusBadge);
    fixture.componentRef.setInput('status', status);
    fixture.detectChanges();
    return fixture.nativeElement as HTMLElement;
  }

  it('shows the label of the status with its icon', () => {
    const element = render('offer');

    expect(element.textContent?.replace('handshake', '').trim()).toBe('Offer');
    expect(element.querySelector('mat-icon')?.textContent).toBe('handshake');
  });

  it('uses the color tokens of the status', () => {
    const element = render('saved');

    expect(element.style.backgroundColor).toBe('var(--app-status-saved-container)');
    expect(element.style.color).toBe('var(--app-status-saved-on-container)');
  });
});
