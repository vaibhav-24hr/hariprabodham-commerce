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
