# Hariprabodham Commerce roadmap

Build a storefront where customers can discover supplements, review product details, manage a cart and place an order. Finish one implementation before starting the next.

## Phase 1 — React, TypeScript, Django REST Framework and PostgreSQL

| Milestone | Status | Expected result |
| --- | --- | --- |
| Frontend foundation | Implemented | Vite, ESLint, shared CSS variables, desktop header, typed navigation and configurable announcement bar |
| Responsive navigation | Deployed | Customers can open, use and close the menu by keyboard or touch across screen sizes |
| Homepage | In review | Introduce the storefront and guide customers to featured products |
| Product browsing | Planned next | Shop and product detail pages with loading, empty and error states |
| Catalog API | Planned | Django models, PostgreSQL migrations, validated responses and a React client using the API |
| Shopping flow | Planned | Working search, accounts, cart, checkout and order history with server-side validation and authorization |
| Release verification | Planned | Automated checks for key journeys, documented local setup and a tested deployment process |

Test each milestone as it is built. The frontend uses Cloudflare Pages. Backend hosting is undecided.

### Current focus on `feature/homepage`

Start with a headline, a short description and a link to featured products. Check the layout at mobile and desktop widths. Add reusable product cards with sample data before connecting the catalog API.

### Responsive header regression checklist

1. Compare visual and keyboard order at 768px and 769px. Preserve a logical focus path in both layouts.
2. Consolidate duplicate mobile visibility rules. Check that collapsed links stay out of the Tab sequence.
3. Check the toggle's name and existing `aria-expanded` state. Connect it to the navigation with `aria-controls`. Support Escape and return focus to the toggle.
4. Check narrow screens, wrapping, visible focus, resizing and both directions of keyboard travel. Clean up unused comments, lint and build.

Search, account and cart buttons are placeholders. Their behavior belongs to the shopping flow.

## Later implementations

| Phase | Change | Keep stable |
| --- | --- | --- |
| 2 | Implement the backend in Java and Spring Boot | React storefront and agreed API behavior |
| 3 | Implement the backend in Node.js and TypeScript | Same frontend and API checks |
| 4 | Build an Angular storefront | One completed backend and the same customer journeys |

Document request and response shapes, status codes, errors and authentication behavior in Phase 1. Reuse contract tests where practical. Record deliberate differences. Compare how each implementation handles validation, transactions, data access and testing.

Introduce Docker, GitHub Actions, Redis, Celery or AWS when reproducibility, automation, performance or hosting needs justify them. No paid services are assumed.

## Development journal

### Homepage — local review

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
