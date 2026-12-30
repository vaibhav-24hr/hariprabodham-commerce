# React fundamentals — How the header reaches the browser

**Hariprabodham Commerce · Day 2 · Interview Q&A**

## Execution flow

Follow the first render of the **Hariprabodham Pharma** header. All paths below are relative to `frontend/`.

The examples assume that `App.tsx` can load the header from `src/components/Header/Header.tsx`. Each question changes one thing at a time.

```text
index.html                  Provides <div id="root"></div> and loads main.tsx
    ↓
src/main.tsx                Creates a React root and calls root.render(...)
    ↓
<StrictMode>                Wraps the tree for extra development checks
    ↓
src/App.tsx                 App chooses which components to show
    ↓
src/components/Header/Header.tsx
    ↓                       Header renders the brand and <Navigation />
src/components/Header/Navigation.tsx
    ↓                       Navigation turns each item into a link
React DOM                   Updates the browser's DOM inside #root
    ↓
Browser                     Displays the brand and four navigation links
```

**Which component is the parent?** `App` is the parent of `Header` because it renders `<Header />`. The file `main.tsx` starts the application. It plays a similar role to Java’s `main()` method.

## Q1. What is the difference between main.tsx and App.tsx? What if App never renders?

**Interview answer**

> In my project, main.tsx connects React to the root element in index.html. App.tsx defines the root component and decides what appears on the page. Right now, App renders the header. If I create the root but never render anything into it, the page stays blank.

**Key distinction:** Importing `App` makes it available to use. Calling `root.render(<App />)` asks React to display it. The actual project also wraps `<App />` in `<StrictMode>`.

The **DOM** is the browser’s tree of page elements. In our project, `createRoot` gives React control of one element in that tree, the empty `div` with the ID `root`. Creating the root alone leaves that element empty.

**Debugging clue:** If the browser tab still says “Hariprabodham Pharma” but the page is blank, the title may be coming from `index.html`. Check the browser console and inspect `#root` before changing the header CSS.

## Q2. What happens if we remove StrictMode but keep rendering App?

**Interview answer**

> The website still works, and TypeScript still checks my code. I lose the extra development checks that StrictMode provides. Those checks help me catch bugs such as a component changing data during rendering or an Effect forgetting to clean up.

| Question | Answer |
| --- | --- |
| Will the header still appear? | Yes, because React still renders `App`, which renders `Header`. |
| Will TypeScript still work? | Yes. Our build runs `tsc -b` to check types independently of React. |
| What checks will I lose? | React can repeat renders and rerun Effect setup and cleanup in development to expose bugs. It can also flag deprecated APIs. |
| Will removing it change those checks in production? | No. The extra checks already run only in development. |

**Project example:** Suppose the mobile menu listens for the Escape key. If its Effect registers a listener without removing it during cleanup, running the Effect again can leave two listeners active. StrictMode can help you spot that problem while developing.

An **Effect** lets a component connect to something outside React, such as the browser’s keyboard events. **Cleanup** undoes that work. In this example, the expected development sequence is `attach listener → remove listener → attach listener`. Only one listener should remain.

**Common mistake** — Seeing two development render logs and assuming users will see two headers. React can call the component twice to check its behavior and still display one header.

## Q3. What happens if I delete App.css but leave its import in App.tsx?

**Interview answer**

> Vite still looks for the file because I imported it. If the file is missing, the page can fail to load and the build fails. I need to remove the import when I delete the stylesheet.

**Remember:** `import "./App.css";` loads styles directly. Even if no CSS rule matches the page, Vite still needs to find the file.

**How it works** — A stylesheet import tells Vite to load a file for its effect on the page. Vite first works out which file the path points to. This step is called **resolving the import**.

**Project example** — We removed both `src/App.css` and its import during cleanup. If we put back just the import, this is what happens when the browser requests the app.

```text
Vite reads src/App.tsx
  -> finds the relative path ./App.css
  -> looks for src/App.css
  -> cannot find it, so App fails to load
```

**Common mistake** — Expecting a page with missing styles to appear. An empty stylesheet still loads. A missing file breaks the import, even when TypeScript reports no error.

## Q4. What happens if I import Header but never render it?

**Interview answer**

> Importing Header makes it available. I need to render `<Header />` to see it on the page. If I never use the import, our lint and TypeScript checks both flag it.

**Project example:** Assuming the file exists and the rest of the code is valid, Vite can still serve the app. In our project, the unused import fails ESLint and triggers TypeScript error `TS6133` because `noUnusedLocals` is enabled.

**How it works** — An import gives `App.tsx` a name it can use. React renders the header when `App` includes it in the JSX it returns. JSX is the HTML-like part of a React component that describes what to display.

```text
App returns the header  -> Header renders the brand and Navigation
App returns an empty fragment -> no brand or links appear
```

**Common mistake** — Treating “unused” and “invisible” as the same thing. If a condition hides the header, the code still refers to `Header`. ESLint’s `@typescript-eslint/no-unused-vars` rule checks for references in the code, regardless of what appears on screen.

## Q5. Why can npm run dev work while npm run build fails?

**Interview answer**

> Vite can turn TypeScript into JavaScript and show the page without checking every type. Our build runs TypeScript first. If that check fails, Vite never starts the production build.

| Command in `frontend/` | What it does in this project |
| --- | --- |
| `npm run dev` | Starts Vite so I can see changes in the browser. |
| `npm run lint` | Runs ESLint separately to check code quality. |
| `npm run build` | Runs `tsc -b && vite build`. The second command runs only if the first succeeds. |

**How it works** — In `package.json`, `tsc` runs the TypeScript compiler. The `-b` option tells it to follow the projects listed in `tsconfig.json`. The `&&` means “continue only if the first command succeeds.”

**Project example** — Suppose we keep the `Header` import but remove its only use. The app’s TypeScript settings in `tsconfig.app.json` enable `noUnusedLocals`, which flags unused local names, including imports.

```text
dev   -> Vite serves the page -> header is absent
build -> TypeScript finds the unused Header import (TS6133)
      -> build stops before vite build
```

**Common mistake:** An unused import and an unused file are different. A leftover image in the assets folder does not automatically cause an unused-import error.

## Q6. Why keep static navigation data outside the React component?

**Interview answer**

> My links stay the same when the component renders again. I keep the array outside the function so React can reuse the same data and the rendering logic stays easy to read.

**Project example:** Home, Shop, About and Contact are fixed for now. If the links later depend on who is signed in, I can use that information inside the component to decide which links to show.

**How it works** — In `src/components/Header/Navigation.tsx`, `navigationItems` is at **module scope**, which means it lives outside the component function. JavaScript creates the array when it runs the file. An array written inside the function would be created again on each call.

```text
Module loads  -> create navigationItems once
First render  -> read that array -> map each item to a list entry
Next render   -> read that array -> map each item to a list entry again
```

**Common mistake** — Assuming this prevents React from rendering again. It only lets us reuse the array. For four links, the main benefit is making it clear which data stays fixed. The `NavigationItem` interface describes the data for TypeScript and disappears when the code becomes JavaScript.

**Product card example** — A static array declared above a component in the same file also survives re-renders. A separate `src/data/products.ts` file gives the homepage and shop a shared source of sample data. Declaring the array inside the component function would create a new array each time the function runs.

## Q7. Why are my links still vertical after I apply Flexbox to the header?

**Interview answer**

> Flexbox arranges direct children. The header has two children, the heading and the navigation area. The list items are children of the `ul`, so I apply Flexbox to the `ul` to put the links in a row.

**How it works** — A **flex container** is an element with `display: flex`. Its direct children become **flex items**. The browser uses the HTML tree for this layout. The React component named `Navigation` contributes a `nav` element to that tree.

**Project example** — `src/components/Header/Header.css` already uses two flex containers. The `.header` rule separates the brand and navigation. The `.header nav ul` rule puts the list items in a row with a 32-pixel gap.

```text
header.header         Flexbox here arranges h1 and nav
├── h1                Hariprabodham Pharma
└── nav
    └── ul            Flexbox here arranges the four list items
        ├── li → a    Home
        ├── li → a    Shop
        ├── li → a    About
        └── li → a    Contact
```

**Common mistake** — Adjusting the header’s `gap` to change the space between links. Each gap belongs to its own flex container. Find the immediate parent of the items you want to space.

**Try it in the browser:** Inspect the `ul` in DevTools. Toggle `display: flex` on it and watch the list change. With the default row direction, the four items sit side by side. The brand stays in place.

## Q8. Why use inline styling when we already have external CSS?

**Interview answer**

> I use external CSS for static styling, such as padding, typography and alignment. I use dynamic styling when CSS values depend on component props or application data.

**How it works** — Props are values a parent passes to a component. React’s `style` prop lets me apply a value directly to an element and update it when the data changes.

**Project example** — `AnnouncementBar.css` sets the padding, font size and text alignment. In `AnnouncementBar.tsx`, the `backgroundColor` and `textColor` props control the colors through inline styles. If the parent leaves either color out, the component uses a CSS variable as a fallback.

## Q9. Why declare `isMenuOpen` in `Header.tsx` instead of `Navigation.tsx` if we want to show and hide the navigation?

**Interview answer**

> I keep the menu state in Header because both the hamburger button and Navigation need it. Header is their closest common parent, so it can manage the state and pass it to Navigation through props. That gives both parts of the menu a single source of truth.

**Why Header owns the state**

```text
Header (owns isMenuOpen)
├── Brand name
├── Navigation
├── HeaderAction
└── Menu toggle button
```

Two parts of the mobile header need the same answer to “Is the menu open?”

- The **toggle button** uses `isMenuOpen` to show the Menu or X icon and to tell screen readers whether the menu is expanded.
- **Navigation** can receive `isMenuOpen` as a prop to decide whether to show or hide its links on mobile.

Moving shared state to the closest common parent is called **lifting state up**. Keeping one value in `Header` prevents the button from showing a close icon while a separate value in `Navigation` keeps the links hidden.

## Q10. Does Flexbox `order` change the DOM or the Tab sequence?

**Interview answer**

> Flexbox `order` changes the visual arrangement of items. The DOM stays the same. By default, Tab follows the order of focusable elements in the DOM.

**Project example** — In the original mobile header, `Header.tsx` rendered `Navigation` before `HeaderAction`. At 768px and below, `order: 1` in `Header.css` put the open links below the action buttons. The brand heading is skipped because it isn't focusable by default.

```text
Visual order      Menu → Search → Account → Cart → Home → Shop → About → Contact
Default Tab order Menu → Home → Shop → About → Contact → Search → Account → Cart
```

**Experiment** — After moving `HeaderAction` before `Navigation` in JSX, I tabbed through both layouts. The action buttons came before the links in both, even though the mobile layout looked unchanged. When I restored the original JSX, Tab reached the open menu links before the actions on mobile. This lets keyboard users reach Home without passing three unrelated buttons.

**Common mistake** — Judging keyboard usability from the visual layout alone. Open the menu with Enter and check how many times you need to press Tab to reach Home. Use Shift+Tab to check the return path.

## Q11. Which class changes when the mobile menu opens?

**Interview answer** — I keep the `navigation` class on the menu and add `open` when it expands. This lets me target the menu separately from any other navigation inside the header.

**Project example** — In `Navigation.tsx`, React chooses the classes from `isMenuOpen`. At widths up to 768px, these rules in `Header.css` determine visibility.

| State | Classes on the element | Result |
| --- | --- | --- |
| Closed | `navigation` | The base rule hides the menu. |
| Open | `navigation open` | Both rules match. The more specific `.header .navigation.open` rule shows it. |

**Common mistake** — Assuming `.navigation` means the menu is open. It identifies the menu in both states. The broader `.header nav` selector also matches any future `nav` inside the header, even one that should stay visible.

## Q12. Should `aria-controls` change when the menu opens?

**Interview answer** — No. The button controls the same navigation element in both states. Its `aria-controls` value identifies that element by ID. The button's `aria-expanded` value tells users whether the menu is open.

**Project example** — A customer using a screen reader needs to identify the icon button and know whether the menu is open. The header exposes three pieces of information to assistive technologies.

| Button attribute | What it communicates | Project value |
| --- | --- | --- |
| `aria-label` | What the button does | Open Menu or Close Menu |
| `aria-expanded` | Whether the menu is open | The current value of `isMenuOpen` |
| `aria-controls` | Which element the button controls | `main-navigation`, the ID of the `nav` |

**Bug we fixed** — The button referenced `main-navigation`, but the navigation ID was `main_navigation`. The menu still opened because React updated the state and CSS showed the links. The browser could not resolve the accessibility relationship because a hyphen and an underscore are different characters. Both values now use `main-navigation`.

**Common mistake** — Giving the menu icon a CSS class named `aria-controls` does not establish an accessibility relationship. Inspect the button in both states and check that its `aria-controls` attribute matches the navigation's unique ID.

## Q13. Why handle Escape on the header?

**Interview answer** — I handle Escape on the header because keyboard events bubble from the focused element to its ancestors. One handler can receive the event from the toggle or a navigation link.

**Project example** — The hamburger and X are icons inside the same button. When focus moves to Shop, the button is outside the event path. The header is still on that path.

```text
Focus on toggle    button → header
Focus on Shop      link → li → ul → nav → header
```

**Common mistake** — Passing a key name as a string to `onKeyDown` causes TypeScript error TS2322. React expects a function. Inside it, check whether `event.key` is `Escape` and the menu is open before closing it. Other keys, including Tab, should keep their usual behavior.

## Q14. When should I pass a handler directly or use an arrow function in JSX?

**Interview answer** — I pass an existing function directly when it already does what I need with the event React supplies. I use an inline arrow when I want to pass a different value or run a short action after the event.

**Hint** — Ask yourself, “What will React pass in, and what does my function expect?” The same rule applies in JavaScript and TypeScript. A named handler can itself be an arrow function.

| Example from the project | What happens when the event fires |
| --- | --- |
| `onKeyDown={handleKeyDown}` in `Header.tsx` | React passes the keyboard event to the handler. It reads `event.key`. |
| `onClick={() => setIsVisible(false)}` in `AnnouncementBar.tsx` | The arrow ignores the click event and passes `false` to the state setter. |
| `onClick={() => setIsMenuOpen((prev) => !prev)}` in `Header.tsx` | The outer arrow handles the click. React calls the inner arrow with the previous menu state to calculate the next one. |

**TypeScript hint** — In `Header.tsx`, `React.KeyboardEvent<HTMLElement>` describes the keyboard event handled on the header. The event carries details such as the key pressed. The boolean describes whether the menu is open. For an inline handler, TypeScript can infer the event type from the JSX attribute. Hover over `onKeyDown` in your editor to see the expected type.

**Common mistakes**

- `onKeyDown={() => handleKeyDown(e)}` refers to an undeclared `e`. The empty parentheses declare no parameter. If you only need to forward the event, pass the handler directly.
- `onClick={setIsVisible(false)}` calls the setter during rendering. Pass a function so React can call it after the click.

## Q15. Why initialize a DOM ref with `null`?

**Interview answer** — I start the ref with `null` because React hasn't attached the button to the ref during the first render. Once React mounts the button, it stores the DOM element in `ref.current`. When React removes the button, it resets `ref.current` to `null`.

| Hook | Purpose |
| --- | --- |
| `useState` | Manage data that affects rendering |
| `useRef` | Access a DOM element directly |

**Project example** — In `Header.tsx`, `isMenuOpen` determines which icon React renders. The button stays mounted while the icon changes. A ref to that button lets us return keyboard focus after Escape. Changing a ref's current value does not trigger a render.

**TypeScript hint** — Use `HTMLButtonElement` as the type argument in angle brackets after `useRef`. Pass `null` as the initial value in parentheses. The type describes the element, and the value means no element is attached yet.

**Common mistake** — Attaching the ref to the Menu icon gives you an SVG element that disappears when the X icon replaces it. Attach the ref to the button that receives keyboard focus.

## Q16. Should ProductCard receive one product or the whole list?

**Interview answer** — I pass one product as a prop because the card displays one item. The parent chooses which products to show and maps them to cards. That lets me reuse the same card on the homepage and in search results.

**Project example** — The parent can use each product's ID as the React key. Our `ProductCardProps` type groups the six fields under a single prop named `product`. When the component parameter is named `props`, the name is available at `props.product.name`. If I destructure the `product` prop, I can read `product.name`.

```text
FeaturedProducts → maps the products array
  ├─ ProductCard → Vitamin C
  ├─ ProductCard → Vitamin D3
  ├─ ProductCard → Omega-3
  └─ ProductCard → Magnesium
```

**Where does `.map()` belong?** Use it in the component responsible for displaying that list. A single featured product needs no loop. If a card later shows a list of ingredients, the card can map those ingredients itself.

**Common mistake** — Importing the full catalog inside the card makes every instance display the same list. Test the card with one product first. It should return one card even when the catalog contains four products.

## Q17. Where should cart state live when product cards add items and the header shows the total?

**Interview answer** — I would lift cart state to `App`, the closest common parent of `Header` and `FeaturedProducts`. I would pass the total quantity to the header and an add-to-cart callback through `FeaturedProducts` to each card.

**Why** — The header is a sibling of `FeaturedProducts`. Keeping the cart in their shared parent lets both use the same source of truth.

**Project example** — Store one entry per product ID with a quantity. Adding Vitamin C twice and Magnesium once gives two entries and three units. Derive the header count by summing quantities.

**Common mistakes** — Counting array entries gives two in this example. See [Q21](#q21-should-totalquantity-have-its-own-state) for how to calculate the badge count. Adding to the cart should leave `inStock` unchanged. The backend will check and deduct stock when it accepts an order.

## Q18. Why store a product ID and quantity in the cart?

**Interview answer** — I store the product ID and quantity because the catalog already holds the product details. Looking up the product by ID avoids duplicate data and keeps the displayed price consistent with the loaded catalog.

**Project example** — Product ID 1 identifies Vitamin C. For two bottles, the cart stores ID 1 and quantity 2. The catalog supplies the unit price of 1,299 cents, so the subtotal is $25.98.

**Database connection** — One cart can contain many products. A typical `cart_items` row holds two foreign keys, `cart_id` and `product_id`, plus the quantity.

**Common mistake** — TypeScript checks that the ID is a number. It cannot guarantee that the product exists. Handle a missing lookup and let the server verify the price and stock at checkout.

## Q19. How should Add to Cart handle a new or existing product?

**Interview answer** — I check the previous cart for a matching product ID. If I find it, I increase its quantity by one. Otherwise, I add a new entry with quantity 1. Both paths return a new array.

**Why** — A functional state updater receives the latest pending cart. A single `.find()` check works even when the cart is empty because it returns `undefined` when there is no match.

**Project example** — Adding Vitamin C twice should leave one entry with quantity 2. Adding Magnesium next should leave that entry unchanged and add a second entry with quantity 1.

**Common mistake** — Array spread copies the item references. It neither checks for duplicate IDs nor copies the objects themselves. Create a new object for the entry whose quantity changes.

## Q20. Why avoid incrementing a cart item's quantity directly in React state?

**Interview answer** — I treat state as a snapshot. Changing an item directly also changes what earlier renders see through that reference. If I pass the same array back to React, it can skip rendering. I return a new array and a new object for the changed item.

**Project example** — After adding Vitamin C a second time, the previous cart should still show quantity 1 and the next cart should show quantity 2. Both carts can share the unchanged Magnesium object.

**Common mistake** — Mutating one item does not remove its neighbors. Losing other products is a separate bug that happens when the replacement array omits them. See Q19 for the two update paths.

## Q21. Should `totalQuantity` have its own state?

**Interview answer** — I keep `cartItems` as the single source of truth. The badge count is a derived value, so I calculate it from the quantities each time `App` renders. A separate state variable would require every cart operation to keep two values in sync.

**How it works** — Inside `App`, place the calculation after the cart state declaration, outside the click handler. When React renders `App` again, the calculation runs with the current cart. Start the running total at zero so an empty cart also works.

**Project example** — Three bottles of Vitamin C and two of Magnesium give a badge count of five. Removing Magnesium leaves three. If a removal handler only updated the cart, a separately stored count could still show five.

**Common mistake** — A local calculation does not trigger a render. Updating the cart state triggers the render that recalculates the total.

### How does `.reduce()` calculate the badge count?

The accumulator is the running total. For each cart item, the callback adds its quantity and returns the next total. Starting at zero gives an empty cart a count of zero.

| Item quantity | Running total before | Running total after |
| --- | --- | --- |
| 2 | 0 | 2 |
| 5 | 2 | 7 |
| 3 | 7 | 10 |

### How do I choose between cartItems.length and totalQuantity?

**Interview answer** — I use `cartItems.length` to check whether the cart has any entries. I use `totalQuantity` for the badge because it counts every unit. With quantities of 2, 3 and 5, there are three entries and ten units.

**Debugging tip** — The array has a length. Each entry has a quantity. Reading `quantity` from the array can leave the empty message visible even after a product is added. If the reducer callback uses braces, remember to return the new total.

## Q22. How does HTML `hidden` differ from conditional rendering in React?

**Interview answer** — The `hidden` attribute keeps the element in the browser's DOM while hiding it from view. With a boolean condition and `&&`, React renders the element only when the condition is true. If the condition becomes false, React removes the element from the DOM.

**Project example** — In `HeaderAction.tsx`, inspect the badge in the browser's Elements panel with an empty cart. Its `span` contains 0 and has the `hidden` attribute. After adding one item, the attribute disappears and the badge shows 1. With conditional rendering, the empty cart would have no badge `span`.

**Common mistake** — Using the quantity itself as the left side of `&&` can display a stray 0. JavaScript returns the number 0, which React renders. Compare the quantity with zero first to produce a boolean.

## Q23. Can HeaderAction own the cart's open state?

**Interview answer** — Yes, if `HeaderAction` renders the cart and handles all the ways to open it. If `App` renders `Header` and `Cart` as siblings, I would keep `isCartOpen` in `App`, their closest common parent.

**Project example** — In the proposed sibling layout, `App` passes an open callback through `Header` to the cart button in `HeaderAction`. It passes a close callback to `Cart`. Both callbacks update the same boolean.

## Q24. Why keep cart visibility separate from the cart items?

**Interview answer** — `isCartOpen` controls whether the panel is visible. `cartItems` records the products and quantities the customer selected. Either can change independently. The header count comes from the items, so it stays accurate when the panel closes.

**Project example** — A customer can open an empty cart. After adding two bottles, they can close the panel and still see 2 on the badge. Keeping the items in `App` preserves them when React removes `Cart` from the page.

**Common mistake** — Passing a state setter and passing an open callback are different choices. The setter takes a new value or an updater. An open callback can take no arguments and set the value to true. Neither needs to return a boolean.

## Q25. How can the cart display product details using only an ID and quantity?

**Interview answer** — For each cart entry, I use `.find()` on the catalog to match the product's `id` to the entry's `productId`. The catalog supplies the name, image and price. The cart supplies the quantity.

**Project example** — An entry for product 4 with quantity 2 should display one row for Magnesium, priced at $18.99 each, with quantity 2.

**Common mistakes** — `.filter()` returns an array even when only one product matches. `.find()` returns the first match or `undefined`. If the catalog no longer contains the product, show an unavailable message before trying to read its details.

## Q26. Why does React need a stable key for each cart row?

**Interview answer** — React uses keys to match sibling elements across renders. When rows move or disappear, stable keys help React preserve the right component state for each remaining item.

**Project example** — In `Cart.tsx`, each product has one row, so `item.id` works as its key. If Vitamin C is removed, Magnesium moves from the second position to the first. Its key stays 4. With array indexes as keys, React could reuse the first row's local input state for Magnesium.

| Identifier | Who uses it? |
| --- | --- |
| React `key` | React matches rows within the same list. The key does not appear as an HTML attribute. |
| HTML `id` | The browser identifies an element in the document. |
| Product ID | Cart handlers use the ID passed to them to select the entry to update or remove. |

**Common mistake** — A component cannot read `key` through its props. Give the handler the product ID directly, even when that same ID supplies the key.

## Q27. Why does Cart use `.map()` twice?

**Interview answer** — The first pass prepares the data. The second turns that data into JSX. I separated them so I could test the product lookup and quantities before building the interface. React also allows a single pass if the lookup and rendering are easy to follow together.

| Pass in `Cart.tsx` | Input | Output for two bottles of Magnesium |
| --- | --- | --- |
| `props.cartItems.map()` | Product ID 4 and quantity 2 | A copy of the catalog product with quantity 2 |
| `shoppingCart.map()` | The combined object | One row showing Magnesium, $18.99 per bottle and quantity 2 |

**Common mistake** — Returning `null` for a missing product keeps a slot in the first array but loses the ID for that slot. If the second pass renders an unavailable message, that element also needs a [stable key](#q26-why-does-react-need-a-stable-key-for-each-cart-row). Keep the original product ID available even when the lookup fails.

## Q28. Why reuse `handleAddToCart` for the cart's + button?

**Interview answer** — Both buttons add one unit of a product. I keep that rule in `App`, where the cart state lives, and pass the same callback to both buttons. Each button supplies its own product ID. That keeps the behavior consistent when the rule changes.

**Project example** — Adding Magnesium from its product card creates a row. Pressing + in that row sends the same ID and increases the quantity to two. See the [callback flow and reuse inventory](code-reuse.md#one-cart-rule-two-buttons).

**Common mistake** — Copying the update logic into `Cart` would create a second place to maintain it. Pass the callback down and call it on click. Keep the quantity in the existing cart state.

## Q29. Which array should I use to calculate the cart subtotal?

**Interview answer** — I derive the subtotal during rendering from `shoppingCart`. Each matched entry has both the unit price and the quantity. I use `.reduce()` to add each line total in cents, starting at zero. I convert to dollars only for display.

**Project example** — Two bottles of Vitamin C at 1,299 cents each plus one bottle of Magnesium at 1,899 cents total 4,497 cents ($44.97). An empty cart totals zero. For an unavailable entry, keep the running total unchanged because the entry has no price.

**Common mistakes** — `props.cartItems` contains only IDs and quantities. The catalog field is `priceInCents`. Storing a second subtotal in state would require synchronizing it with every cart change. See [Q21 on derived values](#q21-should-totalquantity-have-its-own-state).

## Q30. Why should I avoid updating state during rendering?

**Interview answer** — Rendering should be pure. React can run a component more than once with the same inputs. If every render schedules another state update, the component can get stuck in a render loop. Updating a parent while its child renders can also trigger a React warning.

**Project example** — An early version of `Cart` called the removal handler while rendering an unavailable row. Opening the cart was enough to remove a product. Now the row displays a button and waits for the customer to click it.

Customer clicks Remove → `App` updates the cart → React renders the remaining rows and recalculates the badge and subtotal.

**Common mistake** — Confusing render purity with API timing. A component can show a loading state while a request is pending. When the response arrives, a state update gives React the data for a new render.

## Quick recall

- **`.tsx`** lets you write TypeScript with JSX, such as `<Header />`.
- **`<StrictMode>`** enables extra React development checks for the components it wraps.
- **TypeScript’s `strict` setting** controls stricter type checking. It is independent of React’s `<StrictMode>`.
