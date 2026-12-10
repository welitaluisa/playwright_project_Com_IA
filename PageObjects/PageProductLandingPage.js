import { expect } from '@playwright/test';

export class PageProductLandingPage {
  constructor(page) {
    this.page = page;
    this.productList = this.page.locator("//ul[@data-hook='product-list-wrapper']");
    this.productTiles = this.page.locator("//ul[@data-hook='product-list-wrapper']/li[@data-hook='product-list-grid-item']");
    this.firstProductDetailsLink = this.page.locator("(//ul[@data-hook='product-list-wrapper']/li[@data-hook='product-list-grid-item'])[1]//a[@data-hook='product-item-product-details-link']");
    this.sortButton = this.page.locator("[data-hook='sort-floating-dropdown'] [data-hook='floating-dropdown-button']");
    this.sortMenu = this.page.getByRole('menu');
    this.productCount = this.page.locator("[data-hook='ProductsCounterDataHook.Counter']");
    this.productNames = this.page.locator("[data-hook='product-item-name']");
    this.productPrices = this.page.locator("[data-hook='product-item-price-to-pay']");
  }

  async verifyProductListIsLoaded() {
    await expect(this.productList).toBeVisible();
    const productTileCount = await this.productTiles.count();
    await expect(productTileCount).toBeGreaterThan(0);
  }

  async openFirstProductDetails() {
    await this.firstProductDetailsLink.click();
  }

  async chooseSortOption(optionName) {
    await this.sortButton.click();
    await this.sortMenu.getByRole('menuitem', { name: optionName, exact: true }).click();
  }

  async verifySortOption(optionName) {
    await expect(this.sortButton).toHaveAccessibleName(`Sort by: ${optionName}`);
  }

  async verifySortQuery(sortValue) {
    await expect(this.page).toHaveURL((url) => url.searchParams.get('sort') === sortValue);
  }

  async verifyProductCount(countText) {
    await expect(this.productCount).toHaveText(countText);
  }

  async verifyGalleryProducts(products) {
    await expect(this.productNames).toHaveText(products.map((product) => product.name));
    await expect(this.productPrices).toHaveText(products.map((product) => product.price));
  }
}
