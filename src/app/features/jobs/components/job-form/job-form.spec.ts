import { HarnessLoader } from '@angular/cdk/testing';
import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { form, TreeValidationResult } from '@angular/forms/signals';
import { MatButtonHarness } from '@angular/material/button/testing';
import { MatFormFieldHarness } from '@angular/material/form-field/testing';
import { MatInputHarness } from '@angular/material/input/testing';
import { MatSelectHarness } from '@angular/material/select/testing';
import { EMPTY_JOB_DRAFT, JobDraft } from '../../data/job.model';
import { jobDraftSchema } from './job-draft.schema';
import { JobForm } from './job-form';

// Builds the form like the create and edit pages do.
@Component({
  imports: [JobForm],
  template: `<app-job-form [form]="jobForm" submitLabel="Save job" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Host {
  readonly model = signal<JobDraft>(EMPTY_JOB_DRAFT);
  readonly save = vi.fn<(draft: JobDraft) => Promise<TreeValidationResult>>();
  readonly jobForm = form(this.model, jobDraftSchema, {
    submission: {
      action: () => this.save(this.model()),
      onInvalid: (field) => field().errorSummary()[0]?.fieldTree().focusBoundControl(),
    },
  });
}

describe('JobForm', () => {
  let host: Host;
  let element: HTMLElement;
  let loader: HarnessLoader;

  beforeEach(() => {
    const fixture = TestBed.createComponent(Host);
    host = fixture.componentInstance;
    element = fixture.nativeElement;
    loader = TestbedHarnessEnvironment.loader(fixture);
  });

  function field(label: string): Promise<MatFormFieldHarness> {
    return loader.getHarness(MatFormFieldHarness.with({ floatingLabelText: label }));
  }

  async function input(label: string): Promise<MatInputHarness> {
    const control = await (await field(label)).getControl(MatInputHarness);
    if (!control) throw new Error(`No input labelled ${label}`);
    return control;
  }

  async function select(label: string, option: string): Promise<void> {
    const control = await (await field(label)).getControl(MatSelectHarness);
    if (!control) throw new Error(`No select labelled ${label}`);
    await control.open();
    await control.clickOptions({ text: option });
  }

  async function submit(): Promise<void> {
    await (await loader.getHarness(MatButtonHarness.with({ text: 'Save job' }))).click();
  }

  it('explains what is wrong and moves focus to the first invalid field', async () => {
    await (await input('Company')).setValue('   ');
    await (await input('Link to the posting')).setValue('linkedin.com/jobs/view/1');

    await submit();

    expect(await (await field('Job title')).getTextErrors()).toEqual(['Enter the job title.']);
    expect(await (await field('Company')).getTextErrors()).toEqual(['Enter the company name.']);
    expect(await (await field('Link to the posting')).getTextErrors()).toEqual([
      'Enter the full link, starting with https://.',
    ]);
    expect(await (await input('Job title')).isFocused()).toBe(true);
    expect(host.save).not.toHaveBeenCalled();
  });

  it('submits what the user entered in every field', async () => {
    host.save.mockResolvedValue(undefined);

    await (await input('Job title')).setValue('Angular Developer');
    await (await input('Company')).setValue('Pixel Harbor');
    await select('Status', 'Applied');
    await (await input('Link to the posting')).setValue('https://it.indeed.com/viewjob?jk=1');
    await (await input('Location')).setValue('Turin');
    await select('Work mode', 'Hybrid');
    await (await input('Applied on')).setValue('2026-12-01');
    await (await input('Notes')).setValue('Sent with a cover letter.');
    await submit();

    expect(host.save).toHaveBeenCalledExactlyOnceWith({
      title: 'Angular Developer',
      company: 'Pixel Harbor',
      url: 'https://it.indeed.com/viewjob?jk=1',
      status: 'applied',
      location: 'Turin',
      workMode: 'hybrid',
      appliedAt: '2026-12-01',
      notes: 'Sent with a cover letter.',
    });
  });

  it('shows an error of the whole form as an alert', async () => {
    host.save.mockResolvedValue({ kind: 'network', message: 'Cannot reach the server.' });
    await (await input('Job title')).setValue('Angular Developer');
    await (await input('Company')).setValue('Pixel Harbor');

    await submit();

    expect(element.querySelector('[role="alert"]')?.textContent).toBe('Cannot reach the server.');
  });
});
