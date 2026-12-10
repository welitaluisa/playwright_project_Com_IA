import { expect } from '@playwright/test';

export class SignUpDialog {
  constructor(page) {
    this.page = page;
    this.signUpHeadline = this.page.locator('//h2[@data-testid="signUp.headline"]');
    this.alreadyMemberLoginButton = this.page.locator('//button[@aria-label="Already a member? Log In"]');
  }

  async verifySignUpDialogIsVisible() {
    await expect(this.signUpHeadline).toBeVisible();
  }

  async clickAlreadyMemberLoginButton() {
    await this.alreadyMemberLoginButton.click();
  }
}

