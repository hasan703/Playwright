import { test, expect } from '@playwright/test';

// Helper to generate random strings
function randomString(length = 8) {
  const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

test('send multiple random messages', async ({ page }) => {
  await page.goto('https://www.myeschoolhome.com/account/login.html?lang=en&target=%2F');
  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).fill('900066t');
  await page.getByRole('textbox', { name: 'Username' }).press('Tab');
  await page.getByRole('textbox', { name: 'Password' }).fill('eSchool@123');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.getByRole('button', { name: 'Messages' }).waitFor({ state: 'visible' });
  await page.getByRole('button', { name: 'Messages' }).click();

  const numMessages = 3; // Change this to send more/less messages

  for (let i = 0; i < numMessages; i++) {
    await page.getByRole('button', { name: 'Compose' }).click();
    await page.getByRole('menuitem', { name: 'All' }).click();
    await page.getByRole('button', { name: 'Teachers' }).first().click();
    await page.locator('.to-users-all > div:nth-child(2)').first().click();
    await page.getByRole('button', { name: 'Parents' }).click();

    const subject = `test automation ${randomString(5)}`;
    const body = `random body ${randomString(10)}`;

    await page.getByRole('textbox', { name: 'Subject' }).click();
    await page.getByRole('textbox', { name: 'Subject' }).fill(subject);
    await page.locator('#tinyText').click();
    await page.locator('#tinyText').fill(body);
    await page.getByRole('button', { name: 'attach' }).click();
    await page.getByRole('menuitem', { name: 'Upload' }).click();
    await page.setInputFiles('input[type="file"]', 'resources/IMG_1753264182952+(1).jpg');
    await page.getByRole('button', { name: 'Send' }).click();

    // Optionally, verify the message was sent
    await page.getByText(subject).first().waitFor({ state: 'visible' });
  }
});