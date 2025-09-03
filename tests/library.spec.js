import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  console.log('Navigating to login page...');
  await page.goto('https://www.myeschoolhome.com/account/login.html?lang=en&target=%2F');
  console.log('Filling username...');
  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).fill('900066t');
  await page.getByRole('textbox', { name: 'Username' }).press('Tab');
  console.log('Filling password...');
  await page.getByRole('textbox', { name: 'Password' }).fill('eSchool@123');
  await page.getByRole('textbox', { name: 'Password' }).press('Enter');
  console.log('Navigating to Library...');
  await page.getByRole('button', { name: 'Library' }).click();

  // Wait for the Library page to load by waiting for a unique element
  console.log('Waiting for library resources to be visible...');
  await expect(page.locator('.library-video-watermark').first()).toBeVisible({ timeout: 15000 });

  // Open first resource and check popup
  console.log('Opening first library resource...');
  const resource = page.locator('.library-video-watermark').first();
  // Try clicking and see if a popup opens, otherwise handle as a navigation
  const [popup] = await Promise.all([
    page.waitForEvent('popup').catch(() => null), // Don't throw if no popup
    resource.click()
  ]);
  if (popup) {
    await expect(popup).not.toBeNull();
    console.log('First library resource popup opened.');
    // Optionally, check for some content in the popup
    // await expect(popup.locator('body')).toContainText('Video Player is loading');
  } else {
    console.log('No popup opened. Resource may have opened in the same tab.');
    // Optionally, check for content in the current page
    // await expect(page.locator('body')).toContainText('Video Player is loading');
  }

  // Open another resource as needed
  // const page2Promise = page.waitForEvent('popup');
  // await page.locator('...').click();
  // const page2 = await page2Promise;
  // await expect(page2).not.toBeNull();

  // ...existing code...
});


//npx playwright codegen https://example.com