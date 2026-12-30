# Important commits and what to learn from them

Open a commit link to see its exact changes. To study a diff locally without switching branches, run `git show da45e5e` with the hash you want. The [development journal](project-roadmap.md#development-journal) records the debugging and verification behind these milestones.

## Shopping cart

### [`da45e5e`](https://github.com/vaibhav-24hr/hariprabodham-commerce/commit/da45e5ec3ee61abe8f55166611268c0c8ee5dda6) — Prop drilling and reading the cart

**Question** — How does a product card tell its parent which product was clicked?

1. `App.tsx` owns the typed cart state and passes `handleAddToCart` to `FeaturedProducts`.
2. `FeaturedProducts.tsx` forwards the callback to each `ProductCard`. Passing a prop through an intermediate component like this is called prop drilling.
3. `ProductCard.tsx` uses an arrow function to call the handler with that card's product ID when the button is clicked.
4. The handler in `App.tsx` uses `.find()` to read the first matching cart entry. The callback checks the ID. The result is a `CartItem` or `undefined`.

**What to expect at this commit** — The cart starts empty. The handler only logs the lookup result, so even a second click logs `undefined`. This is the **read** step of CRUD.

### [`9f67998`](https://github.com/vaibhav-24hr/hariprabodham-commerce/commit/9f6799811c703b7504d411aea5f32a92fb8da367) — Creating a cart entry and updating its quantity

In `App.tsx`, `handleAddToCart` uses the result of `.find()` to choose between two CRUD operations. Both paths pass a new array to `setCartItems`.

| Operation | Decision | Result |
| --- | --- | --- |
| Create | No item has the clicked ID | Array spread preserves the existing entries and appends one item with quantity 1. |
| Update | The ID already exists | `.map()` returns a new array. Object spread copies the matching item with an increased quantity. Other items keep their original references. |

**Memory check** — Add Vitamin C, Magnesium, then Vitamin C again. Expect two entries and three units. Appending another Vitamin C object would give three entries. Both shapes can pass TypeScript, so check the quantities **and** the number of entries.

### [`ce5a48f`](https://github.com/vaibhav-24hr/hariprabodham-commerce/commit/ce5a48f479cdf2f979bb4ac29cc9367a040d074d) — Cart visibility, quantity badge and product lookup

**Question** — How can the badge show three units while the cart lookup returns two products?

1. `App.tsx` sums the quantities with `.reduce()`. The total travels through `Header` to `HeaderAction`, which hides the badge at zero.
2. The cart button calls the open handler. `App` conditionally renders `Cart` with the entries and a close callback. Closing the panel preserves the entries.
3. `Cart.tsx` maps each entry to a catalog product using `.find()`. Two bottles of Vitamin C and one of Magnesium produce two matches. A missing ID returns `undefined`.

**Checkpoint** — The matches appear in the console. The lookup result omits the quantity, which remains available on each original cart entry.

### [`0bbd0ed`](https://github.com/vaibhav-24hr/hariprabodham-commerce/commit/0bbd0ed56ad3121485b409d6b0d26c4f36cb3a10) — Combining product details with cart quantities

**Question** — How can the cart display a customer's quantity without changing the shared catalog?

In `Cart.tsx`, the map callback copies each matched product and adds the [quantity from the cart entry](javascript.md#q2-when-does-an-object-property-need-an-explicit-key). For a missing product it returns `null`. The result is logged for inspection. Rendering the rows is the next step.

### [`45b9485`](https://github.com/vaibhav-24hr/hariprabodham-commerce/commit/45b94850726c816075a6a19234a5425b22281941) — Rendering cart rows and changing quantities

**Question** — Which cart action can reuse an existing handler, and which needs a new rule?

`Cart.tsx` renders one keyed row per cart entry and preserves the ID for unavailable products. The + button [reuses the product card's add handler](code-reuse.md#one-cart-rule-two-buttons). The − button calls a separate handler in `App.tsx` that ignores missing IDs and stops at one unit.

**Try it** — Add Vitamin C and Magnesium once each. Increase Vitamin C to two, then decrease it to one. The badge should go from 2 to 3 and back to 2. Magnesium should stay at one. Removing a whole row is still pending at this commit.

## Homepage and product catalog

| Commit | Concept | What to inspect |
| --- | --- | --- |
| [`acb353f`](https://github.com/vaibhav-24hr/hariprabodham-commerce/commit/acb353f3b5ac5f3e790c61acd29c40ace8b98f38) | List rendering and component responsibilities | `FeaturedProducts` maps the catalog to cards keyed by ID. Each `ProductCard` formats one price and disables its button when out of stock. |
| [`9abfdc5`](https://github.com/vaibhav-24hr/hariprabodham-commerce/commit/9abfdc506e9a08cad9546d6882f403f98d290618) | Type definitions and runtime data | Compare the `Product` interface in `types/product.ts` with the four sample objects in `data/products.ts`. Prices are stored in cents. |
| [`5a867bc`](https://github.com/vaibhav-24hr/hariprabodham-commerce/commit/5a867bc35048728eba813648e737f34fd1a81f05) | Responsive layout | Compare the text, shop link and image container in `Hero.tsx` with the 768px media query in `Hero.css`. |

## Header and navigation

| Commit | Concept | What to inspect |
| --- | --- | --- |
| [`ff9a755`](https://github.com/vaibhav-24hr/hariprabodham-commerce/commit/ff9a75562793809b96d198aba2dc7198788d4755) | Shared state and keyboard focus | `Header` passes menu state to `Navigation`. Escape closes the menu and a button ref restores focus. Compare the stable `aria-controls` value with the changing `aria-expanded` value. |
| [`f53e0a2`](https://github.com/vaibhav-24hr/hariprabodham-commerce/commit/f53e0a231961ee2a71602c13551be51489c148b0) | Conditional rendering | Dismissing the announcement updates local visibility state. The component then returns `null`. |
| [`d6c4445`](https://github.com/vaibhav-24hr/hariprabodham-commerce/commit/d6c4445aa724ba3c6f901fe23704fec65d3db380) | Optional props and defaults | `AnnouncementBar` requires a message. The two optional colors fall back to CSS variables through `??`. |
| [`a3bc583`](https://github.com/vaibhav-24hr/hariprabodham-commerce/commit/a3bc583ac58630308ad65022e98b4926a3d70241) | Accessible icon buttons | `HeaderAction` gives each button an accessible name. The stylesheet provides hover and keyboard focus styles. |
| [`b615ce3`](https://github.com/vaibhav-24hr/hariprabodham-commerce/commit/b615ce30ada8fad6877f3d3a3db0213585e061f3) | Typed navigation data | `Navigation.tsx` defines a list of labels and paths outside the component and uses each path as a React key. |

## Git workflow

[`91e89c2`](https://github.com/vaibhav-24hr/hariprabodham-commerce/commit/91e89c2d3ee07612633ff4219a3bf552ed0f0ecc) added a [feature branch and pull request walkthrough](git-and-github.md). Compare the staged diff for a single commit with the full branch diff a reviewer sees in a pull request.
