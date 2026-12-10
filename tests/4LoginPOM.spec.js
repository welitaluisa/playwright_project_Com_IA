import { test, expect } from '@playwright/test';
import { baseUrl } from '../Common/URLs.js';
import { PageHomePage } from '../PageObjects/PageHomePage.js';
import { ConsentDialog } from '../Elements/Dialogs/ConsentDialog.js';
import { SignUpDialog } from '../Elements/Dialogs/SignUpDialog.js';
import { SignInDialog } from '../Elements/Dialogs/SignInDialog.js';
import { TestData } from '../Common/TestData.js';

test('Login with valid credentials', async ({ page }) => {
  test.skip(
    !TestData.login.validEmail || !TestData.login.validPassword,
    'Set LOGIN_EMAIL and LOGIN_PASSWORD environment variables to run this test.'
  );

  await page.goto(baseUrl);
  const homePage = new PageHomePage(page);
  await homePage.verifyMainHeadingIsVisible();
  const consentDialog = new ConsentDialog(page);
  await consentDialog.acceptConsentIfVisible();
  await homePage.clickHeaderLoginButton();
  const signUpDialog = new SignUpDialog(page);
  await signUpDialog.verifySignUpDialogIsVisible();
  await signUpDialog.clickAlreadyMemberLoginButton();
  const signInDialog = new SignInDialog(page);
  await signInDialog.loginWithValidCredentials();
  await homePage.verifyAccountMenuIsVisible();
});
