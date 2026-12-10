import { expect } from '@playwright/test';
import { TestData } from '../../Common/TestData.js';

export class SignInDialog {
  constructor(page) {
    this.page = page;
    this.signInHeadline = this.page.locator('//h2[starts-with(@id, "loginHeadline_")]');
    this.emailField = this.page.locator('//input[@type="email" and @autocomplete="email"]');
    this.passwordField = this.page.locator('//input[@type="password" and @autocomplete="current-password"]');
    this.signInLoginButton = this.page.locator('//button[@data-testid="buttonElement" and @aria-label="Log In"]');
  }

  async loginWithValidCredentials() {
    if (!TestData.login.validEmail || !TestData.login.validPassword) {
      throw new Error('Set LOGIN_EMAIL and LOGIN_PASSWORD environment variables to run this login.');
    }

    // Verify that the Sign In pop-up is displayed
    await expect(this.signInHeadline).toBeVisible();
    await this.emailField.fill(TestData.login.validEmail);
    // Verify that the entered email is displayed
    await expect(this.emailField).toHaveValue(TestData.login.validEmail);
    await this.passwordField.fill(TestData.login.validPassword);
    // Verify that the entered Password is displayed
    await expect(this.passwordField).toHaveValue(TestData.login.validPassword);
    // Click the Login button in the Sign In pop-up
    await this.signInLoginButton.click();
  }
}

