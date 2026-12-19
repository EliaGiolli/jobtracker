import { HarnessLoader } from '@angular/cdk/testing';
import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { MatButtonHarness } from '@angular/material/button/testing';
import { MatDialogHarness } from '@angular/material/dialog/testing';
import { Confirmer } from './confirmer';

const QUESTION = {
  heading: 'Delete this job?',
  message: 'It cannot be undone.',
  confirmLabel: 'Delete',
  destructive: true,
};

// Only gives the harness loader a fixture: the dialog opens in the overlay container.
@Component({ template: '', changeDetection: ChangeDetectionStrategy.OnPush })
class Host {}

describe('Confirmer', () => {
  let confirmer: Confirmer;
  let loader: HarnessLoader;

  beforeEach(() => {
    confirmer = TestBed.inject(Confirmer);
    loader = TestbedHarnessEnvironment.documentRootLoader(TestBed.createComponent(Host));
  });

  async function answer(button: string): Promise<void> {
    const dialog = await loader.getHarness(MatDialogHarness);
    await (await dialog.getHarness(MatButtonHarness.with({ text: button }))).click();
  }

  it('asks the question in an alert dialog and resolves true when the user confirms', async () => {
    const answered = confirmer.ask(QUESTION);

    const dialog = await loader.getHarness(MatDialogHarness);
    expect(await dialog.getRole()).toBe('alertdialog');
    expect(await dialog.getTitleText()).toBe('Delete this job?');
    expect(await dialog.getContentText()).toBe('It cannot be undone.');
    await answer('Delete');

    expect(await answered).toBe(true);
  });

  it('resolves false when the user cancels or closes the dialog', async () => {
    const cancelled = confirmer.ask(QUESTION);
    await answer('Cancel');
    expect(await cancelled).toBe(false);

    const closed = confirmer.ask(QUESTION);
    await (await loader.getHarness(MatDialogHarness)).close();
    expect(await closed).toBe(false);
  });
});
