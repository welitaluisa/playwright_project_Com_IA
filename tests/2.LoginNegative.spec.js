import { test, expect } from '@playwright/test';
import { TestData } from '../Common/TestData.js';
import { ConsentDialog } from '../Elements/Dialogs/ConsentDialog.js';

async function openSignInDialog(page) {
  await page.goto('https://testing101.net');
  await expect(page).toHaveTitle('Testing 101 | Software Testing 101');

  const consentDialog = new ConsentDialog(page);
  await consentDialog.acceptConsentIfVisible();

  await page.getByRole('button', { name: 'Log In' }).click();
  await expect(page.getByRole('dialog', { name: 'Sign Up' })).toBeVisible();
  await page.getByRole('button', { name: 'Already a member? Log In' }).click();

  const signInDialog = page.getByRole('dialog', { name: 'Log In' });
  await expect(signInDialog).toBeVisible();
  return signInDialog;
}

test('Login with both fields empty', async ({ page }) => {
  const signInDialog = await openSignInDialog(page);
  await signInDialog.getByRole('button', { name: 'Log In' }).click();

  await expect(signInDialog.getByText('Email cannot be blank')).toBeVisible();
  await expect(signInDialog.getByText('Make sure you enter a password.')).toBeVisible();
});

test('Login with email empty', async ({ page }) => {
  const signInDialog = await openSignInDialog(page);
  await signInDialog.getByRole('textbox', { name: 'Password' }).fill('NotARealPassword123!');
  await signInDialog.getByRole('button', { name: 'Log In' }).click();

  await expect(signInDialog.getByText('Email cannot be blank')).toBeVisible();
});

test('Login with password empty', async ({ page }) => {
  test.skip(!TestData.login.validEmail, 'Set LOGIN_EMAIL environment variable to run this scenario.');
  const signInDialog = await openSignInDialog(page);
  await signInDialog.getByRole('textbox', { name: 'Email' }).fill(TestData.login.validEmail);
  await signInDialog.getByRole('button', { name: 'Log In' }).click();

  await expect(signInDialog.getByText('Make sure you enter a password.')).toBeVisible();
});

test('Login with invalid email format', async ({ page }) => {
  const signInDialog = await openSignInDialog(page);
  await signInDialog.getByRole('textbox', { name: 'Email' }).fill('invalidemail');
  await signInDialog.getByRole('textbox', { name: 'Password' }).fill('NotARealPassword123!');
  await signInDialog.getByRole('button', { name: 'Log In' }).click();

  await expect(signInDialog.getByText('Double check your email and try again.')).toBeVisible();
});

test('Login with incorrect password', async ({ page }) => {
  test.skip(!TestData.login.validEmail, 'Set LOGIN_EMAIL environment variable to run this scenario.');
  const signInDialog = await openSignInDialog(page);
  await signInDialog.getByRole('textbox', { name: 'Email' }).fill(TestData.login.validEmail);
  await signInDialog.getByRole('textbox', { name: 'Password' }).fill('DefinitelyWrongPassword123!');
  await signInDialog.getByRole('button', { name: 'Log In' }).click();

  await expect(signInDialog.getByText('Wrong email or password')).toBeVisible();
});

test('Login with a non-existent email', async ({ page }) => {
  const signInDialog = await openSignInDialog(page);
  await signInDialog.getByRole('textbox', { name: 'Email' }).fill('nonexistent@example.com');
  await signInDialog.getByRole('textbox', { name: 'Password' }).fill('NotARealPassword123!');
  await signInDialog.getByRole('button', { name: 'Log In' }).click();

  await expect(signInDialog.getByText("This email doesn't match any account. Try again.")).toBeVisible();
});
