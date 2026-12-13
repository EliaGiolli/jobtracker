import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { HarnessLoader } from '@angular/cdk/testing';
import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { MatSnackBarHarness } from '@angular/material/snack-bar/testing';
import { Notifier } from './notifier';

// The snackbar opens in an overlay: the harness only needs a fixture to start from.
@Component({ template: '' })
class Host {}

describe('Notifier', () => {
  let loader: HarnessLoader;
  let notifier: Notifier;

  beforeEach(() => {
    loader = TestbedHarnessEnvironment.documentRootLoader(TestBed.createComponent(Host));
    notifier = TestBed.inject(Notifier);
  });

  it('shows a success message without an action', async () => {
    notifier.success('Job saved.');

    const snackBar = await loader.getHarness(MatSnackBarHarness);
    expect(await snackBar.getMessage()).toBe('Job saved.');
    expect(await snackBar.getAriaLive()).toBe('polite');
    expect(await snackBar.hasAction()).toBe(false);
  });

  it('shows an error that can be dismissed and then shown again', async () => {
    notifier.error('Cannot reach the server.');

    const first = await loader.getHarness(MatSnackBarHarness);
    expect(await first.getAriaLive()).toBe('assertive');
    await first.dismissWithAction();
    expect(await loader.getAllHarnesses(MatSnackBarHarness)).toHaveLength(0);

    notifier.error('Cannot reach the server.');
    const second = await loader.getHarness(MatSnackBarHarness);
    expect(await second.getMessage()).toBe('Cannot reach the server.');
  });

  it('does not reopen an error that is already visible', () => {
    const open = vi.spyOn(notifier['snackBar'], 'open');

    notifier.error('First');
    notifier.error('First');
    expect(open).toHaveBeenCalledTimes(1);

    notifier.error('Second');
    expect(open).toHaveBeenCalledTimes(2);
  });
});
