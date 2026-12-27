# TypeScript interview questions

## Q1. What are generics, and how do I recognize a type argument?

**Interview answer** — Generics let me reuse a function or type with different data types while keeping type checks. A type argument tells TypeScript which type to use for a particular call.

**Hint from Java** — In Java's `ArrayList<String>`, the angle brackets tell the compiler what kind of element the list holds. TypeScript uses similar syntax for type arguments.

**Project example** — In `frontend/src/components/Header/Header.tsx`, read `useRef<HTMLButtonElement>(null)` in two parts.

| Part | Meaning |
| --- | --- |
| `<HTMLButtonElement>` | The type argument describes the button the ref will point to. |
| `(null)` | The initial value passed to the function means no button is attached yet. |

TypeScript infers that `menuButtonRef.current` can be an `HTMLButtonElement` or `null`. Hover over `menuButtonRef.current` in your editor to check its type. See [React Q15](react-fundamentals.md#q15-why-initialize-a-dom-ref-with-null) for when React updates it.

**Common mistake** — Putting the type beside `null` inside the parentheses mixes up the type argument and the initial value. The built-in `HTMLButtonElement` type already describes the button, so a separate object type is unnecessary.

**Practice** — If the ref pointed to a search input instead, which part of the call would you change?

## Q2. How does optional chaining help with a nullable ref?

**Interview answer** — TypeScript knows that the button reference can be null. JavaScript's optional chaining operator (`?.`) skips the next access and returns `undefined` if the value on its left is `null` or `undefined`.

**Project example** — When Escape closes the mobile menu, the handler should return focus to the toggle. The button is available through `menuButtonRef.current`. Put the optional chain after `current` so the call to `focus()` runs only when the button exists.

**Common mistake** — Checking whether the button exists tells us nothing about whether the menu is open. The toggle stays mounted in both states. Check `isMenuOpen` separately so Escape leaves focus alone when the menu is already closed.

## Q3. How do you choose fields and types for a product card?

**Interview answer** — I start with what shoppers need to compare products and what the component needs to identify each item. I keep product details and batch information separate.

**Project example** — For the first Featured Products mockup, use a numeric ID, a name, a short description, an image URL and a price. TypeScript uses `number` for both whole and fractional values. A field name such as `priceInCents` makes the unit clear. For example, 1299 cents displays as $12.99. The type alone cannot enforce whole cents.

**Common mistake** — Putting one expiry date on the product when two batches can expire on different dates. A batch can carry an `expiryDate` string in `YYYY-MM-DD` format. The product detail page can use `string[]` for individually listed ingredients and `number` for weight in grams when relevant.

## Q4. What do `:` and `=` mean in a TypeScript variable declaration?

**Remember**

- `:` specifies the type.
- `=` assigns the value.

```typescript
const products : Product[] = [];
const name : string = "Vaibhav";
```

**How to read it** — `Product[]` describes an array of products, and `[]` creates an empty array. In the second example, `string` is the type and `"Vaibhav"` is the value.

## Q5. Why does ProductCard use `import type` for Product?

**Interview answer** — I use `import type` when I only need a name for type checking. TypeScript removes that import from the JavaScript. The `Product` interface describes the shape of a product, while the `products` array supplies the actual data.

**Project example** — In `src/components/ProductCard/ProductCard.tsx`, the card uses this import to describe its `product` prop.

```typescript
import type { Product } from "../../types/product";
```

- `import type` tells TypeScript that this import is only for types.
- `{ Product }` selects the named interface exported from `product.ts`.
- `../../` goes up from the `ProductCard` folder through `components` to `src`. From there, `types/product` points to the interface file.

**Common mistake** — Our `tsconfig.app.json` enables `verbatimModuleSyntax`. Importing the interface as a regular value caused TS1484. Use regular imports for the `products` array you iterate over and the `ProductCard` component you render, because both are needed at runtime.
