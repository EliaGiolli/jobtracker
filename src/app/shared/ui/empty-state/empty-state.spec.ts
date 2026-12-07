import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { EmptyState } from './empty-state';

@Component({
  imports: [EmptyState],
  template: `
    <app-empty-state icon="work" heading="No jobs yet" message="Saved postings appear here.">
      <button type="button">Add your first job</button>
    </app-empty-state>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Host {}

describe('EmptyState', () => {
  it('renders the icon, heading and message', async () => {
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;

    expect(element.querySelector('mat-icon')?.textContent).toBe('work');
    expect(element.querySelector('h2')?.textContent).toBe('No jobs yet');
    expect(element.querySelector('.message')?.textContent).toBe('Saved postings appear here.');
  });

  it('projects the next action', async () => {
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();

    const action = (fixture.nativeElement as HTMLElement).querySelector('.action button');
    expect(action?.textContent).toBe('Add your first job');
  });

  it('uses a default icon and no message when only the heading is given', async () => {
    const fixture = TestBed.createComponent(EmptyState);
    fixture.componentRef.setInput('heading', 'Nothing here');
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;

    expect(element.querySelector('mat-icon')?.textContent).toBe('inbox');
    expect(element.querySelector('.message')).toBeNull();
  });
});
