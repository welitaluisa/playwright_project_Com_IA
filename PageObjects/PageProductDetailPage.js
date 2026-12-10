import { expect } from '@playwright/test';

export class PageProductDetailPage {
  constructor(page) {
    this.page = page;
    this.productTitle = this.page.locator("//h1[@data-hook='product-title']");
    this.addToCartButton = this.page.locator("//div[@data-hook='buy-now-button-container-first-row']//button[@data-hook='add-to-cart']");
    this.sideCartRoot = this.page.locator("main[data-hook='SideCartAppDataHook.root']");
  }

  async verifyPageIsLoaded() {
    await expect(this.page).toHaveURL(/\/product-page\//);
    await expect(this.productTitle).toBeVisible();
  }

  async verifyProductTitle(expectedTitle) {
    await expect(this.productTitle).toHaveText(expectedTitle);
  }

  async addProductToCart() {
    await expect(this.addToCartButton).toBeEnabled();
    await this.addToCartButton.click();
    try {
      await expect(this.sideCartRoot).toBeVisible({ timeout: 4000 });
    } catch {
      await this.addToCartButton.click();
      await expect(this.sideCartRoot).toBeVisible();
    }
  }
}
