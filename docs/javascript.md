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

## Q3. Why calculate the cart subtotal in cents?

**Interview answer** — JavaScript uses binary floating-point numbers, so it can only approximate some decimal prices. I use integer cents for addition and multiplication by whole quantities. Those operations are exact while the inputs and results stay within the safe integer range. I convert to dollars when displaying the subtotal.

**Example** — In JavaScript, 0.1 + 0.2 evaluates to 0.30000000000000004. In cents, 10 + 20 gives exactly 30.

**Cart example** — Ten bottles of Vitamin C at 1,299 cents each cost 12,990 cents. Dividing by 100 gives 129.9. Formatting the display to two decimal places gives $129.90.

**Common mistake** — `.toFixed(2)` returns a string. Keep the [subtotal calculation](react-fundamentals.md#q29-which-array-should-i-use-to-calculate-the-cart-subtotal) numeric and format the final value once, outside the product loop.
