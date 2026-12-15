import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { LinkErrorNotice } from './link-error-notice';

describe('LinkErrorNotice', () => {
  async function alertAt(url: string): Promise<string | undefined> {
    TestBed.configureTestingModule({
      providers: [provideRouter([{ path: '', component: LinkErrorNotice }])],
    });
    const harness = await RouterTestingHarness.create(url);
    return harness.routeNativeElement?.querySelector('[role="alert"]')?.textContent;
  }

  it.each(['/', '/#features'])('stays hidden at %s', async (url) => {
    expect(await alertAt(url)).toBeUndefined();
  });

  it('explains a failed link without repeating the text of the URL', async () => {
    const alert = await alertAt(
      '/#error=access_denied&error_code=otp_expired&error_description=Call+this+number',
    );

    expect(alert).toContain('This link is no longer valid');
    expect(alert).not.toContain('Call this number');
  });
});
