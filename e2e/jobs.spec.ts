import { Browser, expect, Page, test } from '@playwright/test';

// Demo users from supabase/seed.sql.
const ALICE = 'alice@example.com';
const BOB = 'bob@example.com';
const PASSWORD = 'password123';

async function signIn(page: Page, email: string): Promise<void> {
  await page.goto('/login');
  await page.getByLabel('Email').fill(email);
  await page.getByLabel('Password').fill(PASSWORD);
  await page.getByRole('button', { name: 'Sign in' }).click();
  await expect(page).toHaveURL('/dashboard');
}

/** A page in its own browser context, so two users can be signed in at the same time. */
async function pageFor(browser: Browser, email: string): Promise<Page> {
  const page = await (await browser.newContext()).newPage();
  await signIn(page, email);
  return page;
}

test('a user adds, edits and deletes a job', async ({ page }) => {
  // A new title every time: the local database keeps the jobs of the previous runs.
  const title = `E2E Angular Developer ${crypto.randomUUID().slice(0, 8)}`;
  const jobCard = page.getByRole('link', { name: title });

  await signIn(page, ALICE);

  await test.step('the form explains what is missing', async () => {
    await page.goto('/jobs');
    await page.getByRole('link', { name: 'Add job' }).click();
    await expect(page.getByRole('heading', { name: 'Add a job' })).toBeVisible();
    await page.getByRole('button', { name: 'Save job' }).click();
    await expect(page.getByText('Enter the job title.')).toBeVisible();
    await expect(page.getByLabel('Job title')).toBeFocused();
  });

  await test.step('a saved job opens on its own page', async () => {
    await page.getByLabel('Job title').fill(title);
    await page.getByLabel('Company').fill('Playwright Labs');
    await page.getByRole('combobox', { name: 'Status' }).click();
    await page.getByRole('option', { name: 'Applied' }).click();
    await page.getByLabel('Link to the posting').fill('https://www.linkedin.com/jobs/view/42');
    await page.getByRole('button', { name: 'Save job' }).click();

    await expect(page).toHaveURL(/\/jobs\/[0-9a-f-]{36}$/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(title);
    // The badge also holds the name of its icon, so look for the text inside it.
    await expect(page.locator('app-status-badge')).toContainText('Applied');
    await expect(page.getByRole('link', { name: /View on LinkedIn/ })).toBeVisible();
  });

  await test.step('leaving the edit form with changes asks first', async () => {
    await page.getByRole('link', { name: 'Edit', exact: true }).click();
    await expect(page.getByRole('heading', { name: 'Edit job' })).toBeVisible();
    await page.getByLabel('Company').fill('Playwright Labs Italia');
    await page.getByRole('link', { name: 'Cancel' }).click();

    const dialog = page.getByRole('alertdialog', { name: 'Discard your changes?' });
    await dialog.getByRole('button', { name: 'Keep editing' }).click();
    await expect(dialog).toBeHidden();
    await expect(page.getByLabel('Company')).toHaveValue('Playwright Labs Italia');
  });

  await test.step('saved changes show on the job page and in the list', async () => {
    await page.getByRole('button', { name: 'Save changes' }).click();
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(title);
    await expect(page.getByText('Playwright Labs Italia')).toBeVisible();

    await page.getByRole('link', { name: 'All jobs' }).click();
    await expect(jobCard).toBeVisible();
  });

  await test.step('a deleted job leaves the list', async () => {
    await jobCard.click();
    await page.getByRole('button', { name: 'Delete' }).click();
    const dialog = page.getByRole('alertdialog', { name: 'Delete this job?' });
    await dialog.getByRole('button', { name: 'Delete' }).click();

    await expect(page).toHaveURL('/jobs');
    await expect(page.getByText('Job deleted.')).toBeVisible();
    await expect(jobCard).toBeHidden();
  });
});

test("another user's job is not found", async ({ browser }) => {
  const bob = await pageFor(browser, BOB);
  await bob.goto('/jobs');
  // Bob's own job from the seed: its url holds the id that Alice will try.
  const href = await bob.getByRole('link', { name: 'Backend Developer' }).getAttribute('href');
  expect(href).toMatch(/^\/jobs\/[0-9a-f-]{36}$/);

  const alice = await pageFor(browser, ALICE);
  for (const url of [`${href}`, `${href}/edit`]) {
    await alice.goto(url);
    await expect(alice.getByRole('heading', { name: 'Job not found' })).toBeVisible();
    await expect(alice.getByText('Backend Developer')).toBeHidden();
  }
});
