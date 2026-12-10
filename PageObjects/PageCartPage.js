import { expect } from '@playwright/test';

export class PageCartPage {
  constructor(page) {
    this.page = page;
    this.checkoutButton = this.page.locator("//a[@data-hook='CheckoutButtonDataHook.button' and @data-wix-checkout-button='CheckoutButtonDataHook.button']");
  }

  async verifyPageIsLoaded() {
    await expect(this.page).toHaveURL(/testing101\.net\/cart-page/);
    await this.page.waitForLoadState('load');
  }

  async proceedToCheckout() {
    await expect(this.checkoutButton).toBeVisible();
    await this.checkoutButton.click();
  }
}
