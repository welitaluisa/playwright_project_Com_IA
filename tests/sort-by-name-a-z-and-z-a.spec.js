// spec: test-plans/all-products-plp.md
// seed: tests/seed.spec.ts

import { test } from '@playwright/test';
import { allProductsUrl } from '../Common/URLs.js';
import { TestData } from '../Common/TestData.js';
import { ConsentDialog } from '../Elements/Dialogs/ConsentDialog.js';
import { PageProductLandingPage } from '../PageObjects/PageProductLandingPage.js';

test.describe('Sorting', () => {
  test('Sort by name A-Z and Z-A', async ({ page }) => {
    const consentDialog = new ConsentDialog(page);
    const productLandingPage = new PageProductLandingPage(page);

    // 1. Open the All Products page.
    await page.goto(allProductsUrl);
    await consentDialog.acceptConsentIfVisible();

    // 2. Choose Name A-Z.
    await productLandingPage.chooseSortOption(TestData.sort.nameAZ);

    // Name A-Z sets the URL to sort=name_ascending.
    await productLandingPage.verifySortOption(TestData.sort.nameAZ);
    await productLandingPage.verifySortQuery(TestData.sort.nameAscending);

    // A-Z order is Americano, Biscotti, Cappuccino, ChatGPT, ChatGPT 2, ChatGPT 3, Cookie, Espresso, Latte, Tea.
    await productLandingPage.verifyGalleryProducts(TestData.allProducts.nameAZ);

    // 3. Open sort again and choose Name Z-A.
    await productLandingPage.chooseSortOption(TestData.sort.nameZA);

    // Name Z-A reverses that order and updates the query parameter.
    await productLandingPage.verifySortOption(TestData.sort.nameZA);
    await productLandingPage.verifySortQuery(TestData.sort.nameDescending);
    await productLandingPage.verifyGalleryProducts(TestData.allProducts.nameZA);

    // The product count stays at 10.
    await productLandingPage.verifyProductCount(TestData.allProducts.count);
  });
});
