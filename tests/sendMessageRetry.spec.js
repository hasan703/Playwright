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

// Wait for the menu to become visible before clicking
const allMenuItem = page.getByRole('menuitem', { name: 'All' });
await allMenuItem.waitFor({ state: 'visible', timeout: 5000 });
await allMenuItem.click();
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

    // Retry logic: check if the message body appears in #studentMessages list, else retry send (max 3 tries)
    let sent = false;
    for (let attempt = 1; attempt <= 3; attempt++) {
      const messageLocator = page.locator('#studentMessages').getByRole('list').getByText(body, { exact: true });
      try {
        await messageLocator.waitFor({ state: 'visible', timeout: 3000 });
        sent = true;
        console.log('Message sent successfully');
        // Optionally, click the message
        await messageLocator.click();
        break;
      } catch {
        if (attempt < 3) {
          console.log(`Message not found, retrying send (attempt ${attempt + 1})`);
          if (!page.isClosed()) {
  await page.getByRole('button', { name: 'Send' }).click();
}
          
        } else {
          console.log('Message failed to send after 3 attempts');
        }
      }
    }

    // Optionally, verify the message was sent (subject appears)
    if (!sent) {
      console.log('Final verification failed: message not found in the list');
    } else {
      console.log('Final verification succeeded: message found in the list');
    }
    await page.getByText(subject).first().waitFor({ state: 'visible' });
  }
} , { timeout: 120000 });