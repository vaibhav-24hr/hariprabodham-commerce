# Reusing logic and components

## How to spot a chance to reuse code

Before writing a new handler, describe the action in one sentence. Then look for an existing function that takes the same input and makes the same change. For both **Add to Cart** and **+**, the action is “add one unit of this product.”

## One cart rule, two buttons

[`App.tsx`](../frontend/src/App.tsx) owns the cart state and defines `handleAddToCart(productId)`. It passes the same function to two branches of the component tree.

```text
App
├── FeaturedProducts forwards the callback
│   └── ProductCard calls it with the card's product ID
└── Cart calls it with the selected row's product ID
```

The **Add to Cart** button can send a new or existing ID. The **+** button already has an existing ID. The handler checks for a match, creates an entry with quantity 1 when needed, or increases the matching quantity by one. React renders the updated rows and recalculates the header count from the same cart.

### Where to look

| File | What to find |
| --- | --- |
| [App.tsx](../frontend/src/App.tsx) | The handler definition and the two places that pass it as a prop |
| [FeaturedProducts.tsx](../frontend/src/components/ProductCard/FeaturedProducts.tsx) | The callback passed through to each card |
| [ProductCard.tsx](../frontend/src/components/ProductCard/ProductCard.tsx) | The Add to Cart button supplies the product ID on click |
| [Cart.tsx](../frontend/src/components/Cart/Cart.tsx) | Each + button supplies its own row's ID on click |

### Check that both paths agree

| Action | Vitamin C | Magnesium | Header count |
| --- | ---: | ---: | ---: |
| Add each product once from its card | 1 | 1 | 2 |
| Press + for Vitamin C | 2 | 1 | 3 |
| Press + for Magnesium | 2 | 2 | 4 |

Check the individual quantities as well as the total. A button that always sends the first product's ID could still produce the expected total.

## Reuse inventory

Counts reflect the shopping cart branch when the + button was added. A **call site** is a place in the source that calls a function. One JSX location inside a loop can produce many component instances.

| What is shared | How often | Where and why |
| --- | --- | --- |
| `handleAddToCart` | 1 definition, 2 call sites | `ProductCard` and `Cart` both add one unit. `FeaturedProducts` only forwards the callback. |
| `ProductCard` | 1 JSX location, 4 instances | `FeaturedProducts` maps the four sample products to cards. The out-of-stock product still has a card. |
| Lucide `X` icon | 3 JSX locations | `AnnouncementBar` dismisses a message, `Header` closes the menu, and `Cart` closes the panel. Each button has its own action. |
| `products` array | 2 importing files | `FeaturedProducts` lists the catalog. `Cart` looks up product details. |
| `CartItem` type | 2 importing files | `App` types its state and `Cart` types the incoming entries. |
| `Product` type | 2 importing files | `data/products.ts` checks the sample catalog and `ProductCard` checks its product prop. |

**How to check the counts yourself** — Use Find All References on the handler. Separate its definition, prop declarations, forwarding locations and actual calls. For components, inspect whether the JSX runs inside a loop or a condition.

## When to keep logic separate

### When should the minus button be disabled?

**Interview answer** — I disable minus at quantity 1 because a cart row represents at least one unit. Removing the row is a separate action. I also enforce the minimum in the state update so every caller follows the same rule.

### Why check the quantity again inside the handler?

**Interview answer** — Disabling minus tells customers they have reached the minimum and prevents a click on that button. A different control, a keyboard shortcut or a test can still call the handler directly. I check the current cart entry before changing state so every caller respects the minimum.

The two checks answer different questions. In `Cart.tsx`, should the button be disabled? Yes, at 1 or below. In `App.tsx`, may the handler subtract one? Only when the entry exists and its quantity is greater than 1. If the entry is missing, leave the cart unchanged.

| Starting cart | Action | Expected result |
| --- | --- | --- |
| Vitamin C × 2, Magnesium × 1 | Decrease Vitamin C | Vitamin C × 1, Magnesium × 1. The badge drops from 3 to 2. |
| Vitamin C × 1 | Call the handler directly for Vitamin C | Quantity stays at 1. The badge stays at 1. |
| Vitamin C × 1 | Call the handler for missing ID 999 | No new row appears. The badge stays at 1. |

**Common mistake** — A check for “at least 1” allows subtraction at exactly 1. The result is zero. Test the boundary directly because a disabled button can hide this bug during manual testing.

### Other reuse decisions

- **Repeated code** — `ProductCard` and `Cart` each format cents as dollars. That is two copies of the formatting calculation. A shared formatter could keep both displays consistent if the currency rules change.
- **Shared checks** — The product card currently disables its button when an item is out of stock. If stock can change while a cart is open, check availability for both paths.
