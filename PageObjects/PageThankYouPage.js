import { expect } from '@playwright/test';
import { TestData } from '../Common/TestData.js';

export class PageThankYouPage {
  constructor(page) {
    this.page = page;
    this.thankYouConfirmationHeading = this.page.getByRole('heading', { name: /^Thank you,/ });
    this.orderNumber = this.page.getByText(/^Order number:\s*\d+$/);
  }

  async verifyIsLoaded() {
    await expect(this.page).toHaveURL(/\/thank-you-page\//, { timeout: 20000 });
    await expect(this.thankYouConfirmationHeading).toBeVisible();
    await expect(this.orderNumber).toBeVisible();
  }

  async verifySuccessMessage() {
    await expect(this.thankYouConfirmationHeading).toBeVisible();
    const { firstName, lastName } = TestData.checkoutCustomerDetails;
    await expect(this.thankYouConfirmationHeading).toHaveText(`Thank you, ${firstName} ${lastName}`);
  }
}
