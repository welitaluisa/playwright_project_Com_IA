import { test, expect } from '@playwright/test';
import { ConsentDialog } from '../Elements/Dialogs/ConsentDialog.js';
import { CartSidebar } from '../Elements/Cart/CartSidebar.js';
import { PageProductDetailPage } from '../PageObjects/PageProductDetailPage.js';

test('End-To-End Purchase Flow', async ({ page }) => {
  test.setTimeout(90_000);

  // Step 1: Go to the All Products page
  await page.goto('https://www.testing101.net/category/all-products');
  // Step 2: Accept cookies consent dialog
  const consentDialog = new ConsentDialog(page);
  await consentDialog.acceptConsentIfVisible();
  // Step 3: Confirm that the product list is visible
  const productList = page.locator("//ul[@data-hook='product-list-wrapper']");
  await expect(productList).toBeVisible();
  // Step 4: Check that there is at least one product tile available
  const productTiles = page.locator("//ul[@data-hook='product-list-wrapper']/li[@data-hook='product-list-grid-item']");
  const productTileCount = await productTiles.count();
  await expect(productTileCount).toBeGreaterThan(0);
  // Step 5: Click the first product tile to view its details
  const firstProductTile = page.locator("(//ul[@data-hook='product-list-wrapper']/li[@data-hook='product-list-grid-item'])[1]//a[@data-hook='product-item-product-details-link']");
  await firstProductTile.click();
  // Step 6: Verify product details and add the product to the cart
  const productDetailPage = new PageProductDetailPage(page);
  await productDetailPage.verifyPageIsLoaded();
  await productDetailPage.addProductToCart();
  // Step 7: Verify that the cart item and estimated total match
  const cartSidebar = new CartSidebar(page);
  await cartSidebar.verifyPricesMatch();
  // Step 12: Click the View Cart button in the cart sidebar
  await cartSidebar.openFullCart();
  // Step 13: Verify that the current URL matches the Cart page pattern
  await expect(page).toHaveURL(/testing101\.net\/cart-page/);
  // Step 14: Wait until the Checkout page is fully loaded
  await page.waitForLoadState('load');
  // Step 15: Click the Checkout button on the cart page
  const checkoutButton = page.locator("//a[@data-hook='CheckoutButtonDataHook.button' and @data-wix-checkout-button='CheckoutButtonDataHook.button']");
  await expect(checkoutButton).toBeVisible();
  await checkoutButton.click();
  // Step 16: Verify that the current URL matches the Checkout page pattern
  await expect(page).toHaveURL(/testing101\.net\/checkout/);
  // Step 17: Wait until the Checkout page is fully loaded
  await page.waitForLoadState('load');
  const customerDetailsStep = page.locator("//div[@data-hook='CustomerDetailsStep.root']");
  await expect(customerDetailsStep).toBeVisible();
  // Step 18: Fill in the Email field
  const emailInput = page.locator("//div[@data-hook='CustomerDetailsStep.root']//div[@data-hook='form-field-email']//input");
  await emailInput.fill('e2e.tester@example.com');
  // Step 19: Fill in the First Name field
  const firstNameInput = page.locator("//div[@data-hook='CustomerDetailsStep.root']//div[@data-hook='form-field-first_name']//input");
  await firstNameInput.fill('Jane');
  // Step 20: Fill in the Last Name field
  const lastNameInput = page.locator("//div[@data-hook='CustomerDetailsStep.root']//div[@data-hook='form-field-last_name']//input");
  await lastNameInput.fill('Tester');
  // Step 21: Fill in the Phone field
  const phoneInput = page.locator("//div[@data-hook='CustomerDetailsStep.root']//div[@data-hook='form-field-phone']//input");
  await phoneInput.fill('+421912345678');
  // Step 22: Open the Country/Region drop-down menu
  const countryRegionCombobox = page.locator("//div[@data-hook='CustomerDetailsStep.root']//div[@data-hook='form-field-country' and @data-field-type='MLA_COUNTRY']//input[@role='combobox' and @data-hook='input']");
  await expect(countryRegionCombobox).toBeVisible();
  await countryRegionCombobox.click();
  // Step 23: Select Ukraine from the drop-down list
  const ukraineOption = page.locator("//*[@role='listbox']//*[@role='option' and normalize-space(.)='Ukraine']");
  await expect(ukraineOption).toBeVisible();
  await ukraineOption.click();
  // Step 24: Fill in the Address field
  const addressInput = page.locator("//div[@data-hook='CustomerDetailsStep.root']//div[@data-hook='form-field-addressLine']//input");
  await addressInput.fill('10 Khreschatyk Street');
  // Step 25: Fill in the City field
  const cityInput = page.locator("//div[@data-hook='CustomerDetailsStep.root']//div[@data-hook='form-field-city']//input");
  await cityInput.fill('Kyiv');
  // Step 26: Fill in the Zip / Postal Code field
  const postalCodeInput = page.locator("//div[@data-hook='CustomerDetailsStep.root']//div[@data-hook='form-field-postalCode']//input");
  await postalCodeInput.fill('01001');
  // Step 27: Click the Continue button on the first checkout step
  const continueButton = page.locator("//div[@data-hook='CustomerDetailsStep.root']//button[@data-hook='FormDetailsButtons.continue']");
  await expect(continueButton).toBeVisible();
  await continueButton.click();
  // Step 28: Click the Continue / Delivery confirmation button on the second checkout step
  const deliveryConfirmationContinueButton = page.locator("//button[@data-hook='DeliverySectionWrapperDataHook.button']");
  await expect(deliveryConfirmationContinueButton).toBeVisible();
  await deliveryConfirmationContinueButton.click();
  // Step 29: Click the Place Order & Pay button
  const placeOrderAndPayButton = page.locator("//button[@data-hook='place-order-button']");
  await expect(placeOrderAndPayButton).toBeVisible();
  await placeOrderAndPayButton.click();
  // Step 30: Wait for the Thank You page
  await expect(page).toHaveURL(/\/thank-you-page\//, { timeout: 20000 });
  // Step 31: Verify the confirmation heading and order number
  const expectedThankYouMessage = 'Thank you, Jane Tester';
  await expect(page.getByRole('heading', { name: expectedThankYouMessage })).toBeVisible();
  await expect(page.getByText(/^Order number:\s*\d+$/)).toBeVisible();
});
