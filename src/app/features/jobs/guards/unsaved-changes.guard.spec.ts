import type { MockInstance } from 'vitest';
import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { HasUnsavedChanges, unsavedChangesGuard } from './unsaved-changes.guard';

@Component({ template: '', changeDetection: ChangeDetectionStrategy.OnPush })
class FormPage implements HasUnsavedChanges {
  readonly dirty = signal(false);
  hasUnsavedChanges(): boolean {
    return this.dirty();
  }
}

@Component({ template: '', changeDetection: ChangeDetectionStrategy.OnPush })
class OtherPage {}

describe('unsavedChangesGuard', () => {
  let router: Router;
  let page: FormPage;
  let confirm: MockInstance<Window['confirm']>;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([
          { path: 'form', component: FormPage, canDeactivate: [unsavedChangesGuard] },
          { path: 'other', component: OtherPage },
        ]),
      ],
    });
    confirm = vi.spyOn(window, 'confirm');
    router = TestBed.inject(Router);
    const harness = await RouterTestingHarness.create();
    page = await harness.navigateByUrl('/form', FormPage);
  });

  afterEach(() => confirm.mockRestore());

  it('lets the user leave a form without changes, without asking', async () => {
    await router.navigateByUrl('/other');

    expect(confirm).not.toHaveBeenCalled();
    expect(router.url).toBe('/other');
  });

  it('keeps the user on a form with changes unless they confirm', async () => {
    page.dirty.set(true);

    confirm.mockReturnValueOnce(false);
    await router.navigateByUrl('/other');
    expect(router.url).toBe('/form');

    confirm.mockReturnValueOnce(true);
    await router.navigateByUrl('/other');
    expect(router.url).toBe('/other');
    expect(confirm).toHaveBeenCalledTimes(2);
  });
});
