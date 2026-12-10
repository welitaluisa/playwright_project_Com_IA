// spec: test-plans/all-products-plp.md
// seed: tests/seed.spec.ts

import { test } from '@playwright/test';
import { allProductsUrl } from '../Common/URLs.js';
import { TestData } from '../Common/TestData.js';
import { ConsentDialog } from '../Elements/Dialogs/ConsentDialog.js';
import { PageProductLandingPage } from '../PageObjects/PageProductLandingPage.js';

test.describe('Sorting', () => {
  test('Sort by Newest and return to Recommended', async ({ page }) => {
    const consentDialog = new ConsentDialog(page);
    const productLandingPage = new PageProductLandingPage(page);

    // 1. Open the All Products page.
    await page.goto(allProductsUrl);
    await consentDialog.acceptConsentIfVisible();

    // 2. Choose Newest and record the resulting order and query parameter.
    await productLandingPage.chooseSortOption(TestData.sort.newest);

    // Newest reorders the same 10 products and updates the URL.
    await productLandingPage.verifySortOption(TestData.sort.newest);
    await productLandingPage.verifySortQuery(TestData.sort.newestQuery);
    await productLandingPage.verifyGalleryProducts(TestData.allProducts.newest);
    await productLandingPage.verifyProductCount(TestData.allProducts.count);

    // 3. Choose Recommended.
    await productLandingPage.chooseSortOption(TestData.sort.recommended);

    // Recommended restores the default catalog order.
    // Recorded query is sort=recommended; the category URL keeps that value.
    await productLandingPage.verifySortOption(TestData.sort.recommended);
    await productLandingPage.verifySortQuery(TestData.sort.recommendedQuery);
    await productLandingPage.verifyGalleryProducts(TestData.allProducts.recommended);
  });
});
