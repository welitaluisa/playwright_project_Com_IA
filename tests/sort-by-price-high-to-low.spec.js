// spec: test-plans/all-products-plp.md
// seed: tests/seed.spec.ts

import { test } from '@playwright/test';
import { allProductsUrl } from '../Common/URLs.js';
import { TestData } from '../Common/TestData.js';
import { ConsentDialog } from '../Elements/Dialogs/ConsentDialog.js';
import { PageProductLandingPage } from '../PageObjects/PageProductLandingPage.js';

test.describe('Sorting', () => {
  test('Sort by price high to low', async ({ page }) => {
    const consentDialog = new ConsentDialog(page);
    const productLandingPage = new PageProductLandingPage(page);

    // 1. Open the All Products page.
    await page.goto(allProductsUrl);
    await consentDialog.acceptConsentIfVisible();

    // 2. Choose Price (high to low).
    await productLandingPage.chooseSortOption(TestData.sort.priceHighToLow);

    // The label becomes "Sort by: Price (high to low)".
    await productLandingPage.verifySortOption(TestData.sort.priceHighToLow);

    // The query parameter changes from the default URL.
    await productLandingPage.verifySortQuery(TestData.sort.priceDescending);

    // The order is the reverse of scenario 2.1, starting with ChatGPT 3 US$130.00 and ending with Tea US$7.50.
    await productLandingPage.verifyGalleryProducts(TestData.allProducts.priceHighToLow);
  });
});
