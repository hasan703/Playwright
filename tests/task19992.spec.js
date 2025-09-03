import { test, expect } from '@playwright/test';



test('open myeschoolhome website', async ({ page }) => {
  await page.goto('https://www.myeschoolhome.com/');
  // Optionally, check that the page loaded by asserting the title or a visible element
  await expect(page).toHaveTitle(/eSchool Account/i);
});
test('test', async ({ page }) => {
  await page.goto('https://www.myeschoolhome.com/account/login.html?lang=en&target=%2F');
  // Wait for the Username textbox to be visible before interacting
  await expect(page.getByRole('textbox', { name: 'Username' })).toBeVisible();
  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).fill('900066t');
  await expect(page.getByRole('textbox', { name: 'Password' })).toBeVisible();
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('eSchool@123');
  await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
  await page.getByRole('button', { name: 'Login' }).click();
  await page.locator('#master-header').getByRole('img').nth(1).click();
  await expect(page.getByRole('link', { name: 'Logout' })).toBeVisible();
  await page.getByRole('link', { name: 'Logout' }).click();
   await page.getByRole('button', { name: 'Requests new' }).click();
    await page.getByRole('button', { name: 'Request Type' }).click();
      await page.getByRole('button', { name: 'Create' }).click();
  await page.getByRole('menuitem', { name: 'Form' }).click();
});

