// spec: test-plans/all-products-plp.md
// seed: tests/seed.spec.ts

import { test } from '@playwright/test';
import { allProductsPriceAscendingUrl } from '../Common/URLs.js';
import { TestData } from '../Common/TestData.js';
import { ConsentDialog } from '../Elements/Dialogs/ConsentDialog.js';
import { PageProductLandingPage } from '../PageObjects/PageProductLandingPage.js';

test.describe('Sorting', () => {
  test('Reload a sorted URL', async ({ page }) => {
    const consentDialog = new ConsentDialog(page);
    const productLandingPage = new PageProductLandingPage(page);

    // 1. Open the price-ascending All Products URL directly.
    await page.goto(allProductsPriceAscendingUrl);
    await consentDialog.acceptConsentIfVisible();

    // Sort still reads "Price (low to high)" after load.
    await productLandingPage.verifySortOption(TestData.sort.priceLowToHigh);
    await productLandingPage.verifySortQuery(TestData.sort.priceAscending);
    await productLandingPage.verifyGalleryProducts(TestData.allProducts.priceLowToHigh);
    await productLandingPage.verifyProductCount(TestData.allProducts.count);

    // 2. Reload the page.
    await page.reload();

    // Sort still reads "Price (low to high)" after reload.
    await productLandingPage.verifySortOption(TestData.sort.priceLowToHigh);
    await productLandingPage.verifySortQuery(TestData.sort.priceAscending);
    await productLandingPage.verifyGalleryProducts(TestData.allProducts.priceLowToHigh);
    await productLandingPage.verifyProductCount(TestData.allProducts.count);
  });
});
