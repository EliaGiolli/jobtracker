import { expect, test } from '@playwright/test';

const PASSWORD = 'correct-horse';

test('a visitor registers, signs out and signs in again', async ({ page }) => {
  // A new address every time: the local database keeps the users of the previous runs.
  const email = `e2e-${crypto.randomUUID()}@example.com`;
  const accountButton = page.getByRole('button', { name: `Account: ${email}` });

  await test.step('a protected page asks to sign in', async () => {
    await page.goto('/jobs');
    await expect(page.getByRole('heading', { name: 'Sign in' })).toBeVisible();
  });

  await test.step('after registering, the requested page opens', async () => {
    await page.getByRole('link', { name: 'Create an account' }).click();
    // The login page stays visible while this one loads, and it has an email field too.
    await expect(page.getByRole('heading', { name: 'Create an account' })).toBeVisible();
    await page.getByLabel('Email').fill(email);
    await page.getByLabel('Password', { exact: true }).fill(PASSWORD);
    await page.getByLabel('Repeat password').fill(PASSWORD);
    await page.getByRole('button', { name: 'Create account' }).click();
    await expect(page).toHaveURL('/jobs');
    await expect(accountButton).toBeVisible();
  });

  await test.step('the session survives a refresh', async () => {
    await page.reload();
    await expect(accountButton).toBeVisible();
    await expect(page).toHaveURL('/jobs');
  });

  await test.step('after signing out, the page is protected again', async () => {
    await accountButton.click();
    await page.getByRole('menuitem', { name: 'Sign out' }).click();
    await expect(page).toHaveURL('/login');
    await page.goto('/jobs');
    await expect(page).toHaveURL('/login?returnUrl=%2Fjobs');
  });

  await test.step('a wrong password is refused', async () => {
    await page.getByLabel('Email').fill(email);
    await page.getByLabel('Password').fill('wrong-password');
    await page.getByRole('button', { name: 'Sign in' }).click();
    await expect(page.getByRole('alert')).toHaveText('Wrong email or password.');
  });

  await test.step('the right password opens the requested page', async () => {
    await page.getByLabel('Password').fill(PASSWORD);
    await page.getByRole('button', { name: 'Sign in' }).click();
    await expect(page).toHaveURL('/jobs');
    await expect(accountButton).toBeVisible();
  });
});
