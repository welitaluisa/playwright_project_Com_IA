// spec: test-plans/all-products-plp.md
// seed: tests/seed.spec.ts

import { test } from '@playwright/test';
import { allProductsUrl } from '../Common/URLs.js';
import { TestData } from '../Common/TestData.js';
import { ConsentDialog } from '../Elements/Dialogs/ConsentDialog.js';
import { PageProductLandingPage } from '../PageObjects/PageProductLandingPage.js';

test.describe('Sorting', () => {
  test('Sort by price low to high', async ({ page }) => {
    const consentDialog = new ConsentDialog(page);
    const productLandingPage = new PageProductLandingPage(page);

    // 1. Open the All Products page.
    await page.goto(allProductsUrl);
    await consentDialog.acceptConsentIfVisible();

    // 2. Open Sort by and choose Price (low to high).
    await productLandingPage.chooseSortOption(TestData.sort.priceLowToHigh);

    // The button label becomes "Sort by: Price (low to high)".
    await productLandingPage.verifySortOption(TestData.sort.priceLowToHigh);

    // The URL contains sort=price_ascending.
    await productLandingPage.verifySortQuery(TestData.sort.priceAscending);

    // The gallery order is Tea US$7.50, Latte US$10.00, Espresso US$15.00, ChatGPT 2 US$20.00, Cookie US$25.99, Americano US$40.01, Biscotti US$45.50, ChatGPT US$85.00, Cappuccino US$85.50, ChatGPT 3 US$130.00.
    await productLandingPage.verifyGalleryProducts(TestData.allProducts.priceLowToHigh);

    // The count remains "10 products".
    await productLandingPage.verifyProductCount(TestData.allProducts.count);
  });
});
