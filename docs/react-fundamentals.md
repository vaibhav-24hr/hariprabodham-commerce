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

## Quick recall

- **`.tsx`** lets you write TypeScript with JSX, such as `<Header />`.
- **`<StrictMode>`** enables extra React development checks for the components it wraps.
- **TypeScript’s `strict` setting** controls stricter type checking. It is independent of React’s `<StrictMode>`.
