# E-commerce edge cases

## Navigation and keyboard access

- A shopper presses Tab while the mobile menu is closed.
- A shopper presses Escape while focus is on the last link in the mobile menu.
- The screen changes from mobile to desktop and back while the menu is open.
- A keyboard user removes the cart row that contains the focused button.
- A screen reader user encounters several buttons named “Remove” in the same cart.

## Product browsing

- The catalog loads successfully but contains no products.
- A shopper opens a bookmarked product page after the product has been deleted.
- Two products share a name but have different sizes and prices.
- A shopper changes the search term twice, and the first search finishes last.

## Cart quantities and removal

- A shopper taps Add to Cart twice before the badge updates.
- A shopper adds the same product from both the homepage and its detail page.
- A shopper adds two sizes of the same product and removes only one size.
- A shopper tries to decrease the quantity when only one unit remains.
- A cart contains three different products with quantities of two, five and three.
- A shopper removes the last item, then immediately adds it again.
- A shopper clears the cart twice in quick succession.

## Product availability

- A shopper opens a saved cart containing two available products and one deleted product, then closes it without taking any action.
- A shopper removes a deleted product with a quantity of three while other products remain in the cart.
- Two products have disappeared from the catalog. The shopper removes only the second one.
- Every product in a saved cart has disappeared from the catalog.
- A product still appears in the catalog but sells out after the shopper adds it.
- A shopper has five units in the cart when the available stock drops to two.

## Prices and totals

- A cart contains ten units priced at $12.99 each.
- A cart contains one item priced at $0.10 and another priced at $0.20.
- A cart contains a free sample and one paid item. The shopper removes the paid item.
- A product changes price between the time it is added and the time the cart is reopened.
- A discount brings the subtotal one cent below the free shipping threshold.

## Saved carts

- A first-time visitor opens the store with no saved cart.
- A shopper refreshes immediately after clearing the cart.
- The browser blocks access to storage or runs out of space during a cart update.
- A saved cart contains unreadable data or uses an older format.
- A saved quantity is zero, negative, fractional or missing.
- A shopper clears the cart in one tab while changing a quantity in another.
- A second customer signs in on a shared device after the first customer signs out.

## Checkout and orders

- Two shoppers try to buy the last unit at the same time.
- A shopper presses Place Order twice while the first request is still pending.
- The store creates an order, but the connection drops before the customer receives confirmation.
- A shopper's session expires after entering a shipping address but before placing the order.
- A shopper uses the browser's Back button after completing a purchase and submits the checkout form again.
