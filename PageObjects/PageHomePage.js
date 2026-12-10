import { expect } from '@playwright/test';
import { TestData } from '../Common/TestData.js';

export class PageHomePage {
  constructor(page) {
    this.page = page;
    this.mainHeading = this.page.locator('//div[@data-testid="richTextElement"]//span[normalize-space(text())="Software Testing 101"]');
    this.headerLoginButton = this.page.locator('//button[@data-testid="handle-button" and .//span[normalize-space(text())="Log In"]]');
    this.accountMenuButton = this.page.getByRole('button', { name: `${TestData.login.validEmail.split('@')[0]} account` });
  }

  async verifyMainHeadingIsVisible() {
    await expect(this.mainHeading).toBeVisible();
  }

  async clickHeaderLoginButton() {
    await this.headerLoginButton.click();
  }

  async verifyAccountMenuIsVisible() {
    await expect(this.accountMenuButton).toBeVisible();
  }
}

