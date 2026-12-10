import { expect } from '@playwright/test';

export class PageCheckout {
  constructor(page) {
    this.page = page;
    this.customerDetailsStep = this.page.locator("//div[@data-hook='CustomerDetailsStep.root']");
    this.emailInput = this.page.locator(`//div[@data-hook='CustomerDetailsStep.root']//div[@data-hook='form-field-email']//input`);
    this.firstNameInput = this.page.locator(`//div[@data-hook='CustomerDetailsStep.root']//div[@data-hook='form-field-first_name']//input`);
    this.lastNameInput = this.page.locator(`//div[@data-hook='CustomerDetailsStep.root']//div[@data-hook='form-field-last_name']//input`);
    this.phoneInput = this.page.locator(`//div[@data-hook='CustomerDetailsStep.root']//div[@data-hook='form-field-phone']//input`);
    this.countryRegionCombobox = this.page.locator(`//div[@data-hook='CustomerDetailsStep.root']//div[@data-hook='form-field-country' and @data-field-type='MLA_COUNTRY']//input[@role='combobox' and @data-hook='input']`);
    this.ukraineOption = this.page.locator("//*[@role='listbox']//*[@role='option' and normalize-space(.)='Ukraine']");
    this.addressInput = this.page.locator(`//div[@data-hook='CustomerDetailsStep.root']//div[@data-hook='form-field-addressLine']//input`);
    this.cityInput = this.page.locator(`//div[@data-hook='CustomerDetailsStep.root']//div[@data-hook='form-field-city']//input`);
    this.postalCodeInput = this.page.locator(`//div[@data-hook='CustomerDetailsStep.root']//div[@data-hook='form-field-postalCode']//input`);
    this.continueFromCustomerDetailsButton = this.page.locator("//div[@data-hook='CustomerDetailsStep.root']//button[@data-hook='FormDetailsButtons.continue']");
    this.deliveryConfirmationContinueButton = this.page.locator("//button[@data-hook='DeliverySectionWrapperDataHook.button']");
    this.placeOrderAndPayButton = this.page.locator("//button[@data-hook='place-order-button']");
  }

  async verifyPageIsLoaded() {
    await expect(this.page).toHaveURL(/testing101\.net\/checkout/);
    await this.page.waitForLoadState('load');
    await expect(this.customerDetailsStep).toBeVisible();
  }

  async fillCustomerDetails(customerDetails) {
    await this.emailInput.fill(customerDetails.email);
    await this.firstNameInput.fill(customerDetails.firstName);
    await this.lastNameInput.fill(customerDetails.lastName);
    await this.phoneInput.fill(customerDetails.phone);
    await expect(this.countryRegionCombobox).toBeVisible();
    await this.countryRegionCombobox.click();
    await expect(this.ukraineOption).toBeVisible();
    await this.ukraineOption.click();
  }

  async fillDeliveryDetails(deliveryDetails) {
    await this.addressInput.fill(deliveryDetails.address);
    await this.cityInput.fill(deliveryDetails.city);
    await this.postalCodeInput.fill(deliveryDetails.postalCode);
  }

  async continueToDelivery() {
    await expect(this.continueFromCustomerDetailsButton).toBeVisible();
    await this.continueFromCustomerDetailsButton.click();
  }

  async continueToPayment() {
    await expect(this.deliveryConfirmationContinueButton).toBeVisible();
    await this.deliveryConfirmationContinueButton.click();
  }

  async placeOrder() {
    await expect(this.placeOrderAndPayButton).toBeVisible();
    await this.placeOrderAndPayButton.click();
  }
}
