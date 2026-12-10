import { test, expect } from '@playwright/test';
import { TestData } from '../Common/TestData.js';
import { ConsentDialog } from '../Elements/Dialogs/ConsentDialog.js';

test('Login with valid credentials', async ({ page }) => {
  const { validEmail, validPassword } = TestData.login;
  if (!validEmail || !validPassword) {
    test.skip(true, 'Set LOGIN_EMAIL and LOGIN_PASSWORD environment variables to run this test.');
  }

  await page.goto('https://testing101.net');
  // Verify that the page title is as expected
  await expect(page).toHaveTitle('Testing 101 | Software Testing 101');
  const consentDialog = new ConsentDialog(page);
  await consentDialog.acceptConsentIfVisible();
  // Click the Login button in the header
  await page.getByRole('button', { name: 'Log In' }).click();
  // Verify that the Sign Up pop-up is displayed
  await expect(page.getByRole('dialog', { name: 'Sign Up' })).toBeVisible();
  // Click the "Already a member? Log In" button
  await page.getByRole('button', { name: 'Already a member? Log In' }).click();
  // Verify that the Sign In pop-up is displayed
  await expect(page.getByRole('dialog', { name: 'Log In' })).toBeVisible();
  // Enter a valid email address in the Email field
  await page.getByRole('textbox', { name: 'Email' }).fill(validEmail);
  // Verify that the entered email is displayed
  await expect(page.getByRole('textbox', { name: 'Email' })).toHaveValue(validEmail);
  // Enter a valid password into the Password field
  await page.getByRole('textbox', { name: 'Password' }).fill(validPassword);
  // Verify that the entered Password is displayed
  await expect(page.getByRole('textbox', { name: 'Password' })).toHaveValue(validPassword);
  // Click the Login button in the Sign In pop-up
  await page.getByRole('dialog', { name: 'Log In' }).getByRole('button', { name: 'Log In' }).click();
  // Verify that Account menu is present on the Header after Login
  await expect(page.getByRole('button', { name: `${validEmail.split('@')[0]} account` })).toBeVisible();
});