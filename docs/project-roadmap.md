# Hariprabodham Commerce roadmap

Build a storefront where customers can discover supplements, review product details, manage a cart and place an order. Finish one implementation before starting the next.

## Phase 1 — React, TypeScript, Django REST Framework and PostgreSQL

| Milestone | Status | Expected result |
| --- | --- | --- |
| Frontend foundation | Implemented | Vite, ESLint, shared CSS variables, desktop header, typed navigation and configurable announcement bar |
| Responsive navigation | Deployed | Customers can open, use and close the menu by keyboard or touch across screen sizes |
| Homepage | Merged | Introduce the storefront and guide customers to featured products |
| Product browsing | Planned next | Shop and product detail pages with loading, empty and error states |
| Catalog API | Planned | Django models, PostgreSQL migrations, validated responses and a React client using the API |
| Shopping flow | Cart in progress | Working search, accounts, cart, checkout and order history with server-side validation and authorization |
| Release verification | Planned | Automated checks for key journeys, documented local setup and a tested deployment process |

Test each milestone as it is built. The frontend uses Cloudflare Pages. Backend hosting is undecided.

### Current focus on `feature/shopping-cart`

Keep the cart across page refreshes with browser storage. Start by deciding which data to save.

### Responsive header regression checklist

1. Compare visual and keyboard order at 768px and 769px. Preserve a logical focus path in both layouts.
2. Consolidate duplicate mobile visibility rules. Check that collapsed links stay out of the Tab sequence.
3. Check the toggle's name and existing `aria-expanded` state. Connect it to the navigation with `aria-controls`. Support Escape and return focus to the toggle.
4. Check narrow screens, wrapping, visible focus, resizing and both directions of keyboard travel. Clean up unused comments, lint and build.

Search and account buttons are placeholders. The cart button opens the cart panel.

## Later implementations

| Phase | Change | Keep stable |
| --- | --- | --- |
| 2 | Implement the backend in Java and Spring Boot | React storefront and agreed API behavior |
| 3 | Implement the backend in Node.js and TypeScript | Same frontend and API checks |
| 4 | Build an Angular storefront | One completed backend and the same customer journeys |

Document request and response shapes, status codes, errors and authentication behavior in Phase 1. Reuse contract tests where practical. Record deliberate differences. Compare how each implementation handles validation, transactions, data access and testing.

Introduce Docker, GitHub Actions, Redis, Celery or AWS when reproducibility, automation, performance or hosting needs justify them. No paid services are assumed.

## Development journal

### Shopping cart — data model and update logic

- The developer defined `CartItem` in `frontend/src/types/cart.ts`. [React Q18](react-fundamentals.md#q18-why-store-a-product-id-and-quantity-in-the-cart) explains the choice of fields.
- The agent checked the ID type against `Product.id`. Lint and the production build passed for the initial interface.
- The developer initialized cart state in `App.tsx`. The agent verified that adding the [array type argument](typescript.md#q6-what-is-the-difference-between-cartitem-and-cartitem) changed the inferred type from `never[]` to `CartItem[]`.
- The first handler draft placed both update paths inside `.find()`, which skips the callback for an empty cart. The developer separated the lookup from the update and passed the handler through `FeaturedProducts` to `ProductCard`. The agent verified that enabled cards passed IDs 1, 2 and 4.
- The build caught a [missing cart item object](typescript.md#q7-where-does-the-product-id-come-from-when-the-cart-lookup-finds-nothing) when the handler appended only the ID. The developer fixed it by creating an entry with the product ID and quantity 1. Lint and the production build passed.
- **Repeat-click test** — The developer observed that the quantity stayed at 1 because the handler skipped the update for existing items. The developer added an [immutable update](important-commits.md#shopping-cart) using `.map()`. In an isolated handler test with a fresh state snapshot after each click, the agent verified that adding Vitamin C, Magnesium and Vitamin C produced quantities 2 and 1. Lint and the production build passed.
- **Edge case** — In a separate simulation, two additions using the same render's state lost the first addition. A functional updater that performs the lookup on the latest pending cart would handle that case.
- **Badge count** — The developer used `.reduce()` in `App.tsx` to [derive the total quantity](react-fundamentals.md#q21-should-totalquantity-have-its-own-state). The agent tested the saved expression with an empty cart and then quantities of 2, 5 and 3. The running totals were 0, 2, 7 and 10. Lint and the production build passed.
- **Badge visibility** — The developer passed the total through `Header` to `HeaderAction`. The agent verified that the rendered badge had the [`hidden` attribute](react-fundamentals.md#q22-how-does-html-hidden-differ-from-conditional-rendering-in-react) at zero and displayed counts of 1 and 3.
- **Cart label** — Wrapping the template literal in JSX braces fixed the syntax error. The agent verified the rendered button labels for 0, 1 and 3. Lint and the production build passed. The label still needs the word “item” or “items” after the count.
- **Cart panel** — The developer [separated visibility from cart contents](react-fundamentals.md#q24-why-keep-cart-visibility-separate-from-the-cart-items) in `App`. Passing open and close callbacks fixed the setter type mismatch. Both buttons have click handlers, and `App` conditionally renders `Cart`.
- **Empty cart** — The developer corrected the prop type to `CartItem[]` and checked the array length. The agent verified the rendered message was visible for zero entries and hidden for one and three entries. Lint and the production build passed.
- **Product lookup** — [Commit `ce5a48f`](important-commits.md#ce5a48f--cart-visibility-quantity-badge-and-product-lookup) connects cart entries to the catalog. The agent verified matches for IDs 4 and 1 and an undefined result for ID 999. Next, keep each entry's quantity alongside its product when rendering the cart.
- **Cart quantities** — An earlier lookup [returned `undefined` for valid products](javascript.md#q1-what-is-the-difference-between-null-and-undefined). The developer fixed the callback by returning a copy of each matched product with an [explicit quantity property](javascript.md#q2-when-does-an-object-property-need-an-explicit-key). Component checks confirmed an empty array for an empty cart, Vitamin C × 2, Magnesium × 3 and `null` for missing ID 999. The catalog stayed unchanged.
- **Cart rows** — The developer added [stable product keys](react-fundamentals.md#q26-why-does-react-need-a-stable-key-for-each-cart-row) and formatted unit prices. The agent verified the rendered names, prices and quantities without a missing-key warning. Lint and the build passed. With only ID 999, the cart showed neither a row nor an explanation because the original array still had one entry.

- **Unavailable products** — The developer added a fallback to the [second mapping pass](react-fundamentals.md#q27-why-does-cart-use-map-twice). Rendering a mix of Magnesium and missing IDs 999 and 998 showed the product and both messages. React warned that the messages lacked keys. Lint and the production build passed.

- **Increase quantity** — The developer [reused the add handler](code-reuse.md#one-cart-rule-two-buttons) in the cart. An isolated component test added Vitamin C and Magnesium from their cards, then invoked each row's + button. Only the selected quantity increased each time. The header count went from 2 to 3 to 4. Lint and the production build passed.
- **Decrease quantity** — The developer added labels to both buttons and chose to [disable minus at the minimum quantity](code-reuse.md#when-should-the-minus-button-be-disabled). The first draft left minus enabled at 1 and called the add handler. The build caught a missing product ID lookup on a null value and a comparison between stock availability and quantity.

- **Minimum quantity test** — The first [decrease handler](code-reuse.md#why-check-the-quantity-again-inside-the-handler) allowed 1 to become 0 and added missing IDs. The developer added an early return for missing entries and required a quantity above 1. Direct tests confirmed that 2 became 1, 1 stayed at 1 and ID 999 left the cart unchanged. A component test confirmed that pressing + and then − changed the badge from 2 to 3 and back to 2 without changing the other row. Lint and the production build passed.

- **Remove product** — The developer replaced a nested map and filter with a single filter that keeps other product IDs. A component test verified that an unknown ID left the cart unchanged, removing two units reduced the badge from 3 to 1, and removing the last entry restored the empty message. Lint and the production build passed.

- **Subtotal** — The developer calculated the [cart subtotal](react-fundamentals.md#q29-which-array-should-i-use-to-calculate-the-cart-subtotal) in [integer cents](javascript.md#q3-why-calculate-the-cart-subtotal-in-cents) and skipped missing products. Component tests confirmed that increasing, decreasing and removing items updated the amount. Moving the subtotal outside the product loop stopped it repeating for each row. Formatting it to two decimal places made ten bottles of Vitamin C display $129.90.
- **Clear Cart** — The developer reset the cart array in App. The badge and subtotal update from that same array. Codex ran component checks with three units across two products. Clearing hid the badge, removed both rows and changed $44.97 to $0.00. Clearing again kept the cart empty. Adding Magnesium brought the subtotal to $18.99. Lint and the production build passed.

- **Empty cart** — Component checks confirmed that Clear Cart was disabled on opening an empty cart, enabled after adding a product, disabled after clearing and enabled after adding again. Lint and the production build passed. A separate check with a missing product ID exposed a gap. The unavailable row had no Remove button.

- **Unavailable products** — A component check caught a removal callback firing before any click. The developer moved it to the button so [rendering stays pure](react-fundamentals.md#q30-why-should-i-avoid-updating-state-during-rendering). Codex verified removal from a mixed cart, removal of the last item and removal of just the second of two unavailable items. In the mixed cart the badge dropped from five to three and the subtotal stayed at $44.97. Lint and the production build passed.

### Homepage — merged in PR #3

- **Implemented** — The Hero and four featured cards use sample data. The developer wrote the product components and the agent styled the responsive grid.
- **Verification** — A stray JSX expression passed an unsupported prop to `ProductCard`. After the developer removed it, lint and the production build passed. Rendering checks confirmed four cards and a disabled Omega-3 button. The browser preview timed out, so mobile and desktop visual checks remain open.
- **Planned** — [Lift cart state to App](react-fundamentals.md#q17-where-should-cart-state-live-when-product-cards-add-items-and-the-header-shows-the-total). Enabled product buttons still need click handlers.

### Responsive header — deployed

- **Implemented** — Desktop navigation, a dismissible announcement bar and a keyboard-accessible mobile toggle shipped in [PR #2](https://github.com/vaibhav-24hr/hariprabodham-commerce/pull/2).
- **Decision** — `Header` owns menu state so the toggle and navigation share one value. See [React Q9 and Q10](react-fundamentals.md#q9-why-declare-ismenuopen-in-headertsx-instead-of-navigationtsx-if-we-want-to-show-and-hide-the-navigation).
- **Layout experiment** — Moving `HeaderAction` before `Navigation` changed the desktop layout. Mobile looked the same because the open navigation has `order: 1` at 768px and below.
- **Verification** — The developer tested both layouts and reported that Tab reached the actions before the links in both. The agent confirmed the saved JSX sequence. Lint and build passed before this experiment.
- **Decision after testing** — Restored `Navigation` before `HeaderAction` to keep the intended desktop layout and give keyboard users direct access to the open menu. The developer confirmed that Tab reached mobile links before the actions. The agent verified the saved JSX.
- **CSS cleanup** — Removed the redundant mobile rule targeting every `nav` in the header. The agent verified that the scoped `.navigation` and `.navigation.open` rules remain.
- **Escape handling** — The build caught a boolean event type (TS2339) and an undeclared event variable (TS2304). The developer typed the keyboard event and passed the handler directly in `Header.tsx`. The developer confirmed that Escape closes the mobile menu.
- **Focus restoration** — Tab kept returning to Home because the handler focused the toggle on every keypress. The developer moved the focus call inside the Escape condition. The agent verified the change, and lint and the production build passed. The developer marked the keyboard and responsive checks complete in the PR.
- **Release** — Cloudflare Pages reported success for merge commit `3ac45c8`. The live page referenced the same assets as the local production build. The developer fast-forwarded local `master`, deleted the merged local header branch and created `feature/homepage` at that commit.
