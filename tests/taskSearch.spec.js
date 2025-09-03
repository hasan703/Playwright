import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://test.myeschoolhome.com/crm/login.html?lang=en&target=%2Fcrm%2F');
  await page.getByRole('textbox', { name: 'Username' }).fill('117222t');
  await page.getByRole('textbox', { name: 'Username' }).press('Tab');
  await page.getByRole('textbox', { name: 'Password' }).fill('123456');
  await page.getByRole('button', { name: 'Login' }).click();

  // Wait for the Tasks link to be visible and stable
  const tasksLink = page.getByText('Tasks', { exact: true });
  await expect(tasksLink).toBeVisible({ timeout: 15000 });
  await tasksLink.click();

  // Wait for Backlog Tasks to be visible and stable
  const backlogTasksLink = page.getByText('Backlog Tasks');
  await expect(backlogTasksLink).toBeVisible({ timeout: 15000 });
  await backlogTasksLink.click();

  // If a backdrop overlay exists, close it
  const backdrop = page.locator('.ma-backdrop');
  if (await backdrop.isVisible({ timeout: 2000 }).catch(() => false)) {
    await backdrop.click({ force: true });
  }

  await page.locator('body').press('ControlOrMeta+Shift+F');
  await page.getByPlaceholder('Enter Task ID').click();
  await page.getByPlaceholder('Enter Task ID').fill('11');
  const page1Promise = page.waitForEvent('popup');
  await page.getByRole('button', { name: 'Search' }).click();
  const page1 = await page1Promise;

  // Wait for header div to be visible before clicking
  const headerDiv = page1.locator('header div').nth(1);
  await expect(headerDiv).toBeVisible({ timeout: 3000000 });
  //await headerDiv.click();
 // await headerDiv.click();

  await page1.getByText('Accepted Tasks').click();
  await page1.goto('https://test.myeschoolhome.com/crm/#!/acceptedtasks');
  await page1.locator('body').press('ControlOrMeta+Shift+F');
  await page1.getByPlaceholder('Enter Task ID').fill('348');
  const page2Promise = page1.waitForEvent('popup');
  await page1.getByRole('button', { name: 'Search' }).click();
  const page2 = await page2Promise;
  await page2.getByText('Task ID Reporter Creation Date').click();
}, { timeout: 0 });