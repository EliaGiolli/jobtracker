import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { Confirmer } from '../../../shared/ui/confirm-dialog/confirmer';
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
  const ask = vi.fn<Confirmer['ask']>();

  beforeEach(async () => {
    ask.mockReset();
    TestBed.configureTestingModule({
      providers: [
        { provide: Confirmer, useValue: { ask } },
        provideRouter([
          { path: 'form', component: FormPage, canDeactivate: [unsavedChangesGuard] },
          { path: 'other', component: OtherPage },
        ]),
      ],
    });
    router = TestBed.inject(Router);
    const harness = await RouterTestingHarness.create();
    page = await harness.navigateByUrl('/form', FormPage);
  });

  it('lets the user leave a form without changes, without asking', async () => {
    await router.navigateByUrl('/other');

    expect(ask).not.toHaveBeenCalled();
    expect(router.url).toBe('/other');
  });

  it('keeps the user on a form with changes unless they confirm', async () => {
    page.dirty.set(true);

    ask.mockResolvedValueOnce(false);
    await router.navigateByUrl('/other');
    expect(router.url).toBe('/form');

    ask.mockResolvedValueOnce(true);
    await router.navigateByUrl('/other');
    expect(router.url).toBe('/other');
    expect(ask).toHaveBeenCalledTimes(2);
  });
});
