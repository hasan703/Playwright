//npx playwright codegen https://example.com
import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.myeschoolhome.com/account/login.html?lang=en');
  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).fill('900066t');
  await page.getByRole('textbox', { name: 'Username' }).press('Tab');
  await page.getByRole('textbox', { name: 'Password' }).fill('eSchool@123');
  await page.getByRole('textbox', { name: 'Password' }).press('Enter');
  await page.getByRole('button', { name: 'Library' }).click();
  await page.locator('div:nth-child(11) > .more-settings-library > md-menu > .md-icon-button').click();
  await page.getByRole('menuitem', { name: 'info' }).click();
  await page.getByLabel('package name ...', { exact: true }).getByText('package name is hasan').click();
  await page.getByLabel('package name ...', { exact: true }).getByText('created').click();
  await page.getByLabel('package name ...', { exact: true }).getByText('created').click();
  await page.getByLabel('package name ...', { exact: true }).getByText('Nb of items').click();
  await page.getByRole('button').click();
  await page.getByRole('button', { name: 'package name is hasan' }).click();
  await page.goto('https://www.myeschoolhome.com/?lang=en#!/library?packageId=8Z9p213Pre2');
  await page.getByRole('button', { name: 'Create' }).click();
  await page.locator('md-backdrop').click();
  await page.getByRole('button', { name: 'My files' }).nth(2).click();
  await page.getByRole('button', { name: 'Create' }).click();
  await page.getByRole('menuitem', { name: 'Package' }).click();
  await page.getByRole('textbox', { name: 'Package name' }).click();
  await page.getByRole('textbox', { name: 'Package name' }).fill('hasan package');
  await page.getByLabel('Package name ...').locator('div').filter({ hasText: 'Package name' }).click();
  await page.locator('div:nth-child(41) > .more-settings-library > md-menu > .md-icon-button').click();
  await page.getByRole('menuitem', { name: 'info' }).click();
  await page.getByLabel('hasan package').getByText('hasan package').click();
  await page.getByRole('button').click();
});