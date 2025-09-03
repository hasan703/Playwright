import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.myeschoolhome.com/account/login.html?lang=en&target=%2F');
  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).fill('900066t');
  await page.getByRole('textbox', { name: 'Username' }).press('Tab');
  await page.getByRole('textbox', { name: 'Password' }).fill('eSchool@123');
  await page.getByRole('button', { name: 'Login' }).click();
 await page.getByRole('button', { name: 'Messages' }).waitFor({ state: 'visible' });
  await page.getByRole('button', { name: 'Messages' }).click();
  await page.getByRole('button', { name: 'Compose' }).click();
  await page.getByRole('menuitem', { name: 'All' }).click();
  await page.getByRole('button', { name: 'Teachers' }).first().click();
  await page.locator('.to-users-all > div:nth-child(2)').first().click();
  await page.getByRole('button', { name: 'Parents' }).click();
  await page.getByRole('textbox', { name: 'Subject' }).click();
  await page.getByRole('textbox', { name: 'Subject' }).fill('test automation with upload ');
  await page.locator('#tinyText').click();
  await page.locator('#tinyText').fill('test ');
  await page.getByRole('button', { name: 'attach' }).click();
  await page.getByRole('menuitem', { name: 'Upload' }).click();
  await page.setInputFiles('input[type="file"]', 'resources/IMG_1753264182952+(1).jpg');
  await page.getByRole('button', { name: 'Send' }).click();
  await page.getByText('test automation with upload').nth(1).click();
});