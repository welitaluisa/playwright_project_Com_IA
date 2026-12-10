import { expect } from '@playwright/test';

export class CartSidebar {
  constructor(page) {
    this.page = page;
    this.sidebarRoot = this.page.locator("//main[@data-hook='SideCartAppDataHook.root']");
    const root = "//main[@data-hook='SideCartAppDataHook.root']";
    this.productPrice = this.page.locator(`${root}//div[@data-hook='CartItemDataHook.totalPrice']`);
    this.estimatedTotalValue = this.page.locator(`${root}//span[@data-hook='Footer.estimatedTotalValue']`);
    this.viewCartButton = this.page.locator(`${root}//button[@data-hook='CartButtonDataHooks.root']`);
    this.quantityControl = this.sidebarRoot.locator("//fieldset[@data-hook='CartItemDataHook.quantity']").first();
    this.quantityInput = this.sidebarRoot.locator("//input[@aria-label='Choose quantity']").first();
    this.addOneButton = this.sidebarRoot.locator("//button[@data-hook='counter-plus-button']").first();
    this.removeOneButton = this.sidebarRoot.locator("//button[@data-hook='counter-minus-button']").first();
  }

  async verifyPricesMatch() {
    await expect(this.productPrice).toBeVisible();
    const productPriceInCart = await this.productPrice.textContent();
    await expect(this.estimatedTotalValue).toBeVisible();
    const estimatedTotal = await this.estimatedTotalValue.textContent();
    expect(estimatedTotal?.trim()).toBe(productPriceInCart?.trim());
  }

  async openFullCart() {
    await this.viewCartButton.click();
  }
}
