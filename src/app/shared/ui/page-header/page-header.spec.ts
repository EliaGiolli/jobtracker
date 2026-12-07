import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { PageHeader } from './page-header';

@Component({
  imports: [PageHeader],
  template: `
    <app-page-header heading="Jobs" description="Every posting you saved">
      <button type="button">Add job</button>
    </app-page-header>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Host {}

describe('PageHeader', () => {
  it('renders the heading as the only h1, with its description', async () => {
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;

    const headings = element.querySelectorAll('h1');
    expect(headings).toHaveLength(1);
    expect(headings[0].textContent).toBe('Jobs');
    expect(element.querySelector('.description')?.textContent).toBe('Every posting you saved');
  });

  it('projects the actions', async () => {
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();

    const action = (fixture.nativeElement as HTMLElement).querySelector('.actions button');
    expect(action?.textContent).toBe('Add job');
  });

  it('omits the description when none is given', async () => {
    const fixture = TestBed.createComponent(PageHeader);
    fixture.componentRef.setInput('heading', 'Dashboard');
    await fixture.whenStable();

    expect((fixture.nativeElement as HTMLElement).querySelector('.description')).toBeNull();
  });
});
