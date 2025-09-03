import { test, expect } from '@playwright/test';

const users = [
  { username: '900066t', password: 'eSchool@123' },
  { username: '900026t', password: 'eSchool@123' },
  { username: '90001p', password: 'eSchool@123' },
  { username: '900022s', password: 'eSchool@123' },
  // { username: 'anotherUser', password: 'anotherPass' },
];
// ❌ Invalid users
const invalidUsers = [
  { username: '900066t', password: 'wrongPassword' },
  { username: 'wrongUser', password: 'eSchool@123' },
  { username: '', password: 'eSchool@123' },
  { username: '900066t', password: '' },
];

test.describe('Login Tests for multiple users', () => {
  for (const { username, password } of users) {
    test(`Login Test for user: ${username}`, async ({ page }) => {
      // Navigate to the login page
      await page.goto('https://www.myeschoolhome.com/account/');
      await expect(page).toHaveTitle(/eSchool Account/i);


      await expect(page.getByRole('textbox', { name: 'Username' })).toBeVisible();
      await page.getByRole('textbox', { name: 'Username' }).click();
      await page.getByRole('textbox', { name: 'Username' }).fill(username);
      await expect(page.getByRole('textbox', { name: 'Password' })).toBeVisible();
      await page.getByRole('textbox', { name: 'Password' }).click();
      await page.getByRole('textbox', { name: 'Password' }).fill(password);
      await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
      await page.getByRole('button', { name: 'Login' }).click();
      await page.locator('#master-header').getByRole('img').nth(1).click();
      await expect(page.getByRole('link', { name: 'Logout' })).toBeVisible();
      await page.getByRole('link', { name: 'Logout' }).click();
      // Wait for navigation to complete

    });
  }
});



test.describe('❌ Invalid Login Tests', () => {
  for (const { username, password } of invalidUsers) {
    test(`Login with invalid credentials: ${username}/${password}`, async ({ page }) => {
      await page.goto('https://www.myeschoolhome.com/account/');
      await expect(page.getByRole('textbox', { name: 'Username' })).toBeVisible();

      await page.getByRole('textbox', { name: 'Username' }).fill(username);
      await page.getByRole('textbox', { name: 'Password' }).fill(password);
      await page.getByRole('button', { name: 'Login' }).click();

      // ❌ Expect login failure (adjust based on real app behavior)
      //await page.getByText('Invalid Username or Password.').click();
      await expect(page.getByText('Invalid Username or Password.')).toBeVisible(); // adjust this selector
    });
  }
});
