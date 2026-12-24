# React fundamentals — How the header reaches the browser

**Hariprabodham Commerce · Day 2 · Interview Q&A**

## Execution flow

Follow the first render of the **Hariprabodham Pharma** header. All paths below are relative to `frontend/`.

```text
index.html                  Provides <div id="root"></div> and loads main.tsx
    ↓
src/main.tsx                Creates a React root and calls root.render(...)
    ↓
<StrictMode>                Wraps the tree for extra development checks
    ↓
src/App.tsx                 App chooses which components to show
    ↓
src/components/Header.tsx   Header returns a <header> containing an <h1>
    ↓
React DOM                   Updates the browser's DOM inside #root
    ↓
Browser                     Displays “Hariprabodham Pharma”
```

**Which component is the parent?** `App` is the parent of `Header` because it renders `<Header />`. The file `main.tsx` starts the application. It plays a similar role to Java’s `main()` method.

## Q1. What is the difference between main.tsx and App.tsx? What if App never renders?

**Interview answer**

> In my project, main.tsx connects React to the root element in index.html. App.tsx defines the root component and decides what appears on the page. Right now, App renders the header. If I create the root but never render anything into it, the page stays blank.

**Key distinction:** Importing `App` makes it available to use. Calling `root.render(<App />)` asks React to display it. The actual project also wraps `<App />` in `<StrictMode>`.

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

## Quick recall

- **`.tsx`** lets you write TypeScript with JSX, such as `<Header />`.
- **`<StrictMode>`** enables extra React development checks for the components it wraps.
- **TypeScript’s `strict` setting** controls stricter type checking. It is independent of React’s `<StrictMode>`.
