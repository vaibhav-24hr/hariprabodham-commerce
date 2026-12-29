# JavaScript interview questions

## Q1. What is the difference between `null` and `undefined`?

**Interview answer** — Both are distinct JavaScript values. I usually use `null` to express an intentional absence. JavaScript often produces `undefined` when a value is missing, a lookup fails or a function finishes without returning a value.

**Can an assigned variable be `undefined`?** Yes. In `Cart.tsx`, the variable `product` receives the result of `.find()`. When no ID matches, that result is `undefined`. A developer can also assign `undefined` explicitly.

**Project example** — In an early cart test, the lookup and the outer `.map()` callback produced different results.

| Product ID | Catalog lookup | Value in the mapped array | Why |
| --- | --- | --- | --- |
| 1 | Vitamin C | `undefined` | The callback found the product but reached the end without returning it. |
| 999 | `undefined` | `null` | The missing-product check explicitly returned `null`. |

**Common mistake** — Returning `null` from a `.map()` callback keeps an entry in the array. Inspect the lookup and the callback's return value separately when debugging.

## Q2. When does an object property need an explicit key?

**Interview answer** — JavaScript and TypeScript share the same object literal syntax. I can use shorthand when a variable has the same name as the property I want. When I read a value from another object, I give the new property a name.

| Expression | Meaning |
| --- | --- |
| `{ quantity }` | Shorthand for `{ quantity: quantity }` when a variable named `quantity` is in scope. |
| `{ quantity: item.quantity }` | Create a property named `quantity` and read its value from the cart entry. |
| `{ item.quantity }` | Invalid syntax in both languages. A dotted expression cannot be a shorthand property. |

**Project example** — In `Cart.tsx`, `{ ...product, quantity: item.quantity }` copies the product's fields into a new object and adds the customer's quantity. Two customers can select different quantities of the same product without changing the catalog.

**Common mistake** — The colon in this object separates a key from its value. Compare it with the type annotation in [TypeScript Q8](typescript.md#q8-do-i-need-to-repeat-the-property-types-when-i-call-a-state-setter).
