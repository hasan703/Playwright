// @ts-check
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
});



 /*
To open last HTML report run:
npx playwright show-report
  

To see what is happening while running your Playwright tests:
npx playwright test --headed

To run a specific test , use:
npx playwright test

to inspect the test run, use:
npx playwright codegen https://example.com
*/