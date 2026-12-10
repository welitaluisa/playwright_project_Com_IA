# All Products PLP - Comprehensive Test Plan

## Application Overview

The Product Listing Page (PLP) is the Wix Stores catalog on Software Testing 101. The seed opens the All Products category at `https://www.testing101.net/category/all-products`.

The page includes:

- **Catalog**: 10 products on one page, with no pagination. Each card shows an image, name, price in US dollars, and an Add to Cart button.
- **Merchandising badges**: Tea is marked **New**. Latte is marked **Best Seller**.
- **Browse by**: All Products, Sorting, and Test. Each category has its own breadcrumb, product set, and filter set.
- **Filter by** (All Products): Price range ($7–$130), Color (Black, Purple, White), Size (80 ml, 250 ml, 300 ml, 350 ml, 500 ml, 1200 ml), and Type (Black, Green, Herbal, White).
- **Sort**: Recommended (default), Newest, Price (low to high), Price (high to low), Name A-Z, and Name Z-A. The choice is stored in the `sort` query parameter.
- **Add to cart**: Products without required options can be added from the card. Products with options open a quick view. A successful add opens the side cart and updates the header cart count.
- **Header search**: Submitting the header search leaves the PLP for the site search results page.
- **Consent**: A first visit can show the data-consent dialog before the catalog is usable.

### Catalog reference (All Products)

| Product | Price | Card quantity | Badge | Notes |
| --- | --- | --- | --- | --- |
| ChatGPT | US$85.00 | Yes | — | Also the only product in the Test category |
| ChatGPT 2 | US$20.00 | No | — | Add to Cart opens a quick view |
| Latte | US$10.00 | No | Best Seller | Product page requires a Color (Black or White) |
| Cookie | US$25.99 | Yes | — | Also in the Sorting category |
| Tea | US$7.50 | No | New | Quick view requires Size and Type |
| Espresso | US$15.00 | Yes | — | Can be added directly from the card |
| Cappuccino | US$85.50 | No | — | Matches Size 250 ml together with Tea |
| Americano | US$40.01 | Yes | — | Also in the Sorting category |
| ChatGPT 3 | US$130.00 | Yes | — | Highest price |
| Biscotti | US$45.50 | Yes | — | Also in the Sorting category |

Recommended order is the table order above. Price (low to high) order is Tea, Latte, Espresso, ChatGPT 2, Cookie, Americano, Biscotti, ChatGPT, Cappuccino, ChatGPT 3. Name A-Z order is Americano, Biscotti, Cappuccino, ChatGPT, ChatGPT 2, ChatGPT 3, Cookie, Espresso, Latte, Tea.

### Assumptions        +

- Each scenario starts from a fresh browser session unless its steps say otherwise.
- If the consent dialog "This site asks for consent to use your data" is visible, click **Consent** before the first catalog step.
- Prices, badges, and category membership are the values observed on 17 Oct 2026.

## Test Scenarios

### 1. All Products default listing

**Seed:** `tests/seed.spec.ts`

#### 1.1 Open the catalog

**Steps:**

1. Open `https://www.testing101.net/category/all-products`.
2. Dismiss the consent dialog if it is shown.

**Expected Results:**

- The page title is "All Products | Software Testing 101".
- The breadcrumb is Home / All Products, and All Products is not a link.
- The product count reads "10 products".
- The gallery lists the 10 products in the Recommended order from the catalog reference, each with its price.
- Tea shows a New badge and Latte shows a Best Seller badge.
- Sort reads "Sort by: Recommended".
- The header cart reads "Cart with 0 items".
- There is no pagination control.

**Failure conditions:**

- The count and the number of cards disagree.
- A product name, price, or badge is missing or assigned to the wrong product.

### 2. Sorting

**Seed:** `tests/seed.spec.ts`

#### 2.1 Sort by price low to high

**Steps:**

1. Open the All Products page.
2. Open **Sort by** and choose **Price (low to high)**.

**Expected Results:**

- The button label becomes "Sort by: Price (low to high)".
- The URL contains `sort=price_ascending`.
- The gallery order is Tea US$7.50, Latte US$10.00, Espresso US$15.00, ChatGPT 2 US$20.00, Cookie US$25.99, Americano US$40.01, Biscotti US$45.50, ChatGPT US$85.00, Cappuccino US$85.50, ChatGPT 3 US$130.00.
- The count remains "10 products".

#### 2.2 Sort by price high to low

**Steps:**

1. Open the All Products page.
2. Choose **Price (high to low)**.

**Expected Results:**

- The label becomes "Sort by: Price (high to low)".
- The query parameter changes from the default URL.
- The order is the reverse of scenario 2.1, starting with ChatGPT 3 US$130.00 and ending with Tea US$7.50.

#### 2.3 Sort by name A-Z and Z-A

**Steps:**

1. Open the All Products page.
2. Choose **Name A-Z**.
3. Open sort again and choose **Name Z-A**.

**Expected Results:**

- Name A-Z sets the URL to `sort=name_ascending`.
- A-Z order is Americano, Biscotti, Cappuccino, ChatGPT, ChatGPT 2, ChatGPT 3, Cookie, Espresso, Latte, Tea.
- Name Z-A reverses that order and updates the query parameter.
- The product count stays at 10.

#### 2.4 Sort by Newest and return to Recommended

**Steps:**

1. Open the All Products page.
2. Choose **Newest** and record the resulting order and query parameter.
3. Choose **Recommended**.

**Expected Results:**

- Newest reorders the same 10 products and updates the URL.
- Recommended restores the default catalog order.
- Recommended removes the `sort` parameter, or the page URL is the category URL with no sort value.

#### 2.5 Reload a sorted URL

**Steps:**

1. Open `https://www.testing101.net/category/all-products?sort=price_ascending` directly.
2. Reload the page.

**Expected Results:**

- Sort still reads "Price (low to high)" after load and after reload.
- The price-ascending order from scenario 2.1 is shown.
- The count is "10 products".

### 3. Category navigation

**Seed:** `tests/seed.spec.ts`

#### 3.1 Open the Sorting category

**Steps:**

1. Open the All Products page.
2. In **Browse by**, click **Sorting**.

**Expected Results:**

- The URL is `https://www.testing101.net/category/sorting`.
- The title is "Sorting | Software Testing 101".
- The breadcrumb current item is Sorting.
- The count is "3 products": Biscotti US$45.50, Americano US$40.01, and Cookie US$25.99, in that Recommended order.
- Filter by shows only Price, with the range labeled $25 to $46.
- Color, Size, and Type are absent.
- Sort is Recommended.

#### 3.2 Open the Test category

**Steps:**

1. From any category, click **Test** under Browse by.

**Expected Results:**

- The URL is `https://www.testing101.net/category/test`.
- The title is "Test | Software Testing 101".
- The breadcrumb current item is Test.
- The count is "1 product" (singular).
- The only card is ChatGPT US$85.00, with a quantity control defaulting to 1.
- There is no Filter by section.

#### 3.3 Return to All Products

**Steps:**

1. From the Test category, click **All Products** under Browse by.

**Expected Results:**

- The All Products catalog, filters, and "10 products" count return.
- Sort is Recommended.
- Filters applied on a previous category are not carried over.

#### 3.4 Breadcrumb Home

**Steps:**

1. On All Products, click **Home** in the breadcrumb.

**Expected Results:**

- The browser opens `https://www.testing101.net`.
- The shop header remains available so the user can return to the catalog.

### 4. Checkbox filters

**Seed:** `tests/seed.spec.ts`

#### 4.1 Filter by one size

**Steps:**

1. Open the All Products page.
2. Expand **Size** if its options are collapsed.
3. Check **250 ml**.

**Expected Results:**

- The checkbox is checked.
- The URL contains a Size parameter for "250 ml".
- An applied-filter chip labeled "250 ml" appears, with a clear control, plus a **Clear All** button.
- The count reads "2 products".
- The gallery contains only Tea US$7.50 and Cappuccino US$85.50.
- A status message announces that 2 items matched.

#### 4.2 Combine size and type

**Steps:**

1. With 250 ml still checked, expand **Type**.
2. Check **Herbal**.

**Expected Results:**

- Both 250 ml and Herbal are checked.
- Chips for both values are shown.
- The URL keeps the size parameter and adds `Type=Herbal`.
- The count reads "1 product".
- The only card is Tea US$7.50.
- Cappuccino is no longer listed.

#### 4.3 Select two sizes

**Steps:**

1. Open a fresh All Products page.
2. Check **250 ml** and **80 ml**.

**Expected Results:**

- Both checkboxes stay checked and both chips are shown.
- The gallery is the union of the two sizes, not the intersection.
- Every listed product belongs to at least one selected size.
- Unchecking one size removes only that chip and restores the products that matched only the removed size.

#### 4.4 Filter by type and by color

**Steps:**

1. On a fresh All Products page, expand **Type** and check **Black**.
2. Clear that filter.
3. Expand **Color** and check **Black**, then repeat for **Purple** and **White** on a fresh page each time.

**Expected Results:**

- Color options are named Black, Purple, and White.
- Each selection adds a chip, updates the URL, and limits the gallery to products with that value.
- The count matches the number of cards.
- Clearing the chip restores "10 products".

#### 4.5 Remove one chip and clear all

**Steps:**

1. Apply 250 ml and Herbal, and set sort to Price (low to high).
2. Clear only the Herbal chip.
3. Apply both filters again, then click **Clear All**.

**Expected Results:**

- Removing Herbal leaves 250 ml applied and shows Tea and Cappuccino (2 products). Sort stays Price (low to high).
- Clear All unchecks every filter, removes every chip and the Clear All button, and removes filter parameters from the URL.
- The gallery and the visible count both return to 10 products. Sort remains Price (low to high).
- The announced match count and the visible gallery agree.

**Known observation:** After Clear All with `sort=price_ascending` still in the URL, the status text announced "10 items matched" while the gallery and the "1 product" label stayed on Tea until a full reload. Treat a mismatch between the announcement, the count, and the cards as a failure.

#### 4.6 No matching products

**Steps:**

1. Open All Products.
2. Apply a combination that matches nothing, such as a high minimum price together with a size or type that cannot meet it. Record the combination used.

**Expected Results:**

- The count reads "0 products".
- The gallery is empty and shows the store's empty-state message. Record that exact copy.
- The applied chips remain so the user can remove them.
- Clear All restores 10 products.

#### 4.7 Collapse and expand filter groups

**Steps:**

1. On All Products, click **Price**, **Color**, **Size**, and **Type** once each.
2. Click each heading again.

**Expected Results:**

- Each click toggles that group between expanded and collapsed.
- Collapsing a group hides its controls and does not change the current result set.
- A checked option stays checked after its group is collapsed and expanded.

### 5. Price range

**Seed:** `tests/seed.spec.ts`

#### 5.1 Raise the minimum price

**Steps:**

1. Open All Products and choose Name A-Z so the sort is known.
2. Move the **Minimum price** slider until the left label reads $10.

**Expected Results:**

- The URL contains `Price=10-130` and still contains `sort=name_ascending`.
- A chip reads "$10–$130" and Clear All is available.
- The count is "9 products".
- Tea US$7.50 is absent.
- Latte US$10.00 remains, so the minimum is inclusive.
- The remaining products stay in Name A-Z order.

#### 5.2 Lower the maximum price

**Steps:**

1. On a fresh All Products page, move **Maximum price** until ChatGPT 3 US$130.00 drops out of the gallery and ChatGPT US$85.00 or Cappuccino US$85.50 is the highest remaining price.

**Expected Results:**

- The right-hand price label and the Price query parameter update.
- Every visible price is less than or equal to the displayed maximum.
- A price chip is shown.
- Clearing the chip restores the $7–$130 labels and all 10 products.

#### 5.3 Category price range

**Steps:**

1. Open the Sorting category.
2. Confirm the slider labels read $25 and $46.
3. Raise the minimum above $25.99.

**Expected Results:**

- Cookie US$25.99 drops out once the minimum is above its price.
- Americano and Biscotti remain while their prices are inside the range.
- Returning to All Products shows the $7–$130 range, not $25–$46.

### 6. Product cards and product page navigation

**Seed:** `tests/seed.spec.ts`

#### 6.1 Open a product from its name, image, and badge

**Steps:**

1. On All Products, click the Latte name.
2. Go back to All Products.
3. Click the Latte image.
4. Go back, then click the Best Seller badge.
5. On Tea, click the New badge.

**Expected Results:**

- The name, image, and Best Seller badge all open `https://www.testing101.net/product-page/chatgpt-3`.
- The product page title is "Latte | Software Testing 101", the heading is Latte, the price is US$10.00, and the breadcrumb is Home / All Products / Latte.
- The New badge opens the Tea product page.
- The header cart count is unchanged by navigation.

#### 6.2 Return from the product page to the filtered listing

**Steps:**

1. Sort All Products by Name A-Z and set the minimum price to $10.
2. Open Latte.
3. Click **All Products** in the product-page breadcrumb.
4. Use the browser Back button from the product page on a second attempt.

**Expected Results:**

- The breadcrumb link opens the All Products category URL.
- Browser Back returns to the filtered, sorted listing URL (`sort=name_ascending` and `Price=10-130`) rather than a reset catalog.

### 7. Quantity on the product card

**Seed:** `tests/seed.spec.ts`

#### 7.1 Default quantity and stepper limits

**Steps:**

1. On All Products, find Espresso.
2. Observe the quantity field and the Decrement button.
3. Click Increment once.
4. Click Decrement once.

**Expected Results:**

- The quantity starts at 1 and Decrement is disabled.
- Increment changes the value to 2 and enables Decrement.
- Decrement returns the value to 1 and disables Decrement again.
- Changing quantity does not add the product to the cart.

#### 7.2 Products without a card quantity

**Steps:**

1. Compare Espresso with Tea, Latte, ChatGPT 2, and Cappuccino.

**Expected Results:**

- Espresso, Cookie, Americano, Biscotti, ChatGPT, and ChatGPT 3 show a quantity stepper on the card.
- Tea, Latte, ChatGPT 2, and Cappuccino do not. Their Add to Cart control opens a quick view instead of adding immediately.

### 8. Quick view for products with options

**Seed:** `tests/seed.spec.ts`

#### 8.1 Required options block add to cart

**Steps:**

1. On All Products, click **Add to Cart** on Tea.
2. When the Tea dialog finishes loading, click **Add to Cart** inside it without choosing Size or Type.

**Expected Results:**

- A dialog titled Tea opens.
- It shows the Tea image, heading Tea, price US$7.50, SKU 366615376135191, required Size and Type fields, quantity defaulting to 1, Add to Cart, View More Details, and Close.
- Size options are 250 ml, 300 ml, 350 ml, 500 ml, and 1200 ml.
- Type options are Black, Green, Herbal, and White.
- The cart count stays 0.
- Validation messages "Select Size" and "Select Type" appear.
- The dialog stays open.

#### 8.2 Add a configured product

**Steps:**

1. In the Tea dialog, select Size **250 ml** and Type **Herbal**.
2. Click Increment so quantity is 2.
3. Click **Add to Cart**.

**Expected Results:**

- "Select Size" and "Select Type" disappear after valid selections.
- Decrement is enabled at quantity 2.
- The header cart becomes "Cart with 2 items".
- The side cart opens with heading Cart and "(2 items)".
- The line shows Tea, "Size: 250 ml", "Type: Herbal", quantity 2, and line total US$15.00.
- Estimated total is US$15.00.
- View Cart, Enter a promo code, remove, and quantity controls are available.

#### 8.3 Close the quick view without adding

**Steps:**

1. Open the Tea quick view.
2. Click **Close** before Add to Cart.

**Expected Results:**

- The dialog closes.
- The cart count is unchanged.
- The PLP filters and scroll position remain as they were.

#### 8.4 View More Details

**Steps:**

1. Open the Tea quick view.
2. Click **View More Details**.

**Expected Results:**

- The Tea product page opens.
- Nothing is added to the cart by that link alone.

### 9. Add to cart from the card and side cart

**Seed:** `tests/seed.spec.ts`

#### 9.1 Add a product that has no options

**Steps:**

1. On Espresso, set quantity to 2.
2. Click **Add to Cart**.

**Expected Results:**

- No option dialog appears.
- The side cart opens.
- Espresso is listed with quantity 2 and line total US$30.00.
- The header count increases by 2.

#### 9.2 Cart accumulates separate lines

**Steps:**

1. Add Tea with Size 250 ml, Type Herbal, and quantity 2.
2. Close the side cart.
3. Add Espresso with quantity 2.

**Expected Results:**

- The header count is 4.
- The side cart lists Tea (US$15.00, with Size and Type) and Espresso (US$30.00, with no option list).
- Estimated total is US$45.00.
- Closing the side cart leaves the header count at 4.
- Reloading the PLP keeps the cart count.

#### 9.3 Update and remove a line from the side cart

**Steps:**

1. With Tea quantity 2 in the side cart, click **Add one**.
2. Click **Remove one** until the quantity returns to 2.
3. Click **remove Tea from the cart**.

**Expected Results:**

- Add one changes the line quantity, the line total, the estimated total, and the header count together.
- Remove one decreases them together and does not allow quantity 0 through the stepper.
- Removing the line deletes Tea, updates the item count, and recalculates the estimated total.
- Removing the last line leaves an empty cart and a header count of 0.

#### 9.4 Open the full cart

**Steps:**

1. Add any product.
2. In the side cart, click **View Cart**.
3. Repeat by clicking the header cart icon instead.

**Expected Results:**

- Both controls open `https://www.testing101.net/cart-page`.
- The cart page shows the same products, options, quantities, and totals as the side cart.

### 10. Header search from the PLP

**Seed:** `tests/seed.spec.ts`

#### 10.1 Search for a product name

**Steps:**

1. On All Products, click the header **Search...** field.
2. Type `Latte` and press Enter.

**Expected Results:**

- The URL is `https://www.testing101.net/search?q=Latte`.
- The title is "Search Results: 'Latte' - Software Testing 101".
- Results include tabs such as All, Products, and Blog Posts, with counts.
- Latte US$10.00 appears under Products and links to its product page.
- A Clear search control is available.
- The header cart count is preserved.

#### 10.2 Search with no useful match

**Steps:**

1. Search for `zzzz-no-such-product`.

**Expected Results:**

- The results page states that nothing matched, or the product count is zero. Record the exact empty copy.
- The user can clear the query and return to browsing.

#### 10.3 Clear the search

**Steps:**

1. After searching for Latte, click **Clear search**.

**Expected Results:**

- The search field is emptied.
- The results page no longer filters on Latte.

### 11. Deep links and session state

**Seed:** `tests/seed.spec.ts`

#### 11.1 Open a filtered URL directly

**Steps:**

1. Copy the URL produced by scenario 4.2 (size, type, and sort).
2. Open that URL in a new tab.

**Expected Results:**

- Size and Type are checked, both chips are visible, and sort matches the URL.
- The gallery shows the same single Tea result as the original page.

#### 11.2 Cart survives category and product navigation

**Steps:**

1. Add Espresso with quantity 1.
2. Open the Sorting category, then the Test category, then Latte's product page, then return to All Products.

**Expected Results:**

- The header cart count stays 1 on every page.
- Opening the side cart or cart page still shows Espresso.

### 12. Consent and page chrome

**Seed:** `tests/seed.spec.ts`

#### 12.1 Consent blocks the first interaction

**Steps:**

1. Open All Products in a browser with no stored consent.
2. Try to use sort or a filter before dismissing the dialog.
3. Click **Consent**.

**Expected Results:**

- The dialog is modal and names Consent and Manage options.
- After Consent, the dialog closes and sort, filters, and Add to Cart work.
- A later reload in the same browser does not show the dialog again.

#### 12.2 Skip to content and footer

**Steps:**

1. Load All Products with keyboard focus at the top of the page.
2. Activate **Skip to Main Content** if it is available.
3. Scroll to the footer.

**Expected Results:**

- Skip to Main Content moves focus to the catalog content.
- The footer shows "© 2026 by Mark Shrike".
- The product count and gallery are still available after scrolling back up.
