# Decision log — Mini-shop (Task 3)

## 2026-12-22 — Store Shape & Slices

- **Did:** Designed store shape with separate cart and products slices, normalized cart items (storing IDs + quantities), and derived totals via selectors.
- **Options considered:** Normalization vs denormalization in cart state, derived state vs stored totals (`docs/state-management.md`).
- **Decision & justification:** Store only id and quantity in the cart and compute totals via selectors — a Redux best practice that avoids duplicating data and simplifies persistence.
- **Concepts explained:** Normalized state, derived state / selectors.
- **TODO:** Implement Redux store, slices, and React Context for theme.

## 2026-12-22 — State Library Choice

- **Did:** Chose Redux Toolkit for global state management.
- **Options considered:** Redux Toolkit vs Zustand, weighed against boilerplate, selective subscriptions, persistence middleware, and future query integration (`docs/state-management.md`).
- **Decision & justification:** Redux Toolkit — enforces a strict, predictable architecture via slices and reducers, simplifies debugging complex state changes, and enables seamless integration with RTK Query for API work in the next task.
- **Concepts explained:** Global state store, slices, reducers, and selective subscriptions.
- **TODO:** Set up Redux Toolkit store and initial slices for products and cart.

## 2026-12-26 — Theme: Context vs Store

- **Did:** Implemented the light/dark theme switch with React Context (`ThemeProvider`, `useTheme`, `ThemeToggle`), applying the theme to the whole app and persisting the choice.
- **Options considered:** Theme in React Context vs theme in the Redux store; weighed by change frequency, complexity (derived state, async), and Context's lack of selective subscriptions (`docs/context-api.md`).
- **Decision & justification:** Theme is a rarely-changed global UI setting with no complex business logic, derived state, or async work; Context avoids adding boilerplate to the Redux store and leaves it for frequently-updated domain state (cart, quantity/total counts, products catalog).
- **Concepts explained:** Context vs store trade-offs; Context has no selective subscription, so it fits theme/i18n but not frequently-changing state.
- **TODO:** Log cart persistence, testing strategy, and E2E scope decisions.

## 2026-12-26 — Products Slice Implementation

- **Did:** Set up the Redux store (`configureStore`, typed `useAppDispatch`/`useAppSelector`), added the `products` slice with a `loadProducts` async thunk, typed `Product`/API config, and rendered `ProductList`/`ProductCard` with loading and error states. Fixed strict TypeScript (`id: number`, typed props) and Oxfmt formatting.
- **Options considered:** Store shape already decided (separate products/cart slices, derived totals); for async state the choice was how to model loading/error (slice `status` union + `error` message vs local component state).
- **Decision & justification:** Put `status` and `error` in the Redux slice to share loading state across components (catalog, header/summary) without refetching on navigation and to simplify testing.
- **Concepts explained:** Async thunk lifecycle (`pending`/`fulfilled`/`rejected`), selector-based reads, isolating state in the slice vs component.
- **TODO:** Fix `src/App.test.tsx` (needs Provider; mock the API); testing strategy decision pending.

## 2026-12-26 — Routing: React Router

- **Did:** Chose React Router for the app's navigation (to be wired up: `BrowserRouter`, catalog `/` and cart `/cart` routes, shared layout, `basename` for GitHub Pages deploy).
- **Options considered:** React Router vs TanStack Router vs no router (view switching); weighed what Feature 4 actually requires (cart persistence across navigation), setup cost vs prior knowledge from the Routing module, and stack fit (`docs/router.md`).
- **Decision & justification:** React Router with two routes (catalog and cart) so cart state persistence can be properly verified across URL transitions, browser Back/Forward, and in E2E tests.
- **Concepts explained:** SPA client-side routing, `BrowserRouter`, route layout, `basename` for subpath deployment.
- **TODO:** Add `BrowserRouter` + routes; cart slice and cart page next.

## 2026-12-26 — Router Wiring

- **Did:** Wired `BrowserRouter` with `basename={import.meta.env.BASE_URL}` around the app, added the shared `Layout` (nav with `NavLink`s, cart count, `ThemeToggle`, `Outlet`), and routes `/` (catalog) and `/cart` (cart page).
- **Options considered:** Follows the logged routing decision (React Router, catalog + cart routes).
- **Decision & justification:** Per logged decision — React Router with two routes to verify cart persistence across URL transitions, Back/Forward, and in E2E tests.
- **Concepts explained:** Layout routes with `Outlet`, `NavLink` active classes, `basename` from `BASE_URL`.
- **TODO:** Set Vite `base` for the GitHub Pages deploy path.

## 2026-12-26 — Cart Slice, Selectors & Cart UI

- **Did:** Implemented the cart slice with normalized items (`{ id, quantity }`) and actions `addToCart`, `incrementQuantity`, `decrementQuantity`, `removeFromCart`; added `createSelector`-based `selectCartProducts` (joins cart items with products by id), `selectTotalCount`, and `selectTotalPrice`; wired `ProductCard` add button, `Cart`/`CartItem` with `Counter` and explicit Remove button, and header cart count. Removed inline `reduce` totals from components.
- **Options considered:** Removal behavior — decrementing at quantity 1 auto-removes the item vs explicit Remove button vs disabled decrement at 1; normalized join in selectors per the logged store shape.
- **Decision & justification:** Kept both mechanisms to give users two familiar scenarios: smooth zeroing of an item when decrementing its quantity to zero, and instant one-click removal of the product via the Remove button regardless of its current quantity.
- **Concepts explained:** Memoized selectors (`createSelector`), derived state via selectors, joining normalized cart with products, why components should not compute totals inline.
- **TODO:** Testing strategy decision (unit/component tests, API mocking); cart persistence decision and implementation.

## 2026-12-26 — Cart Summary in Header (Feature 4)

- **Did:** Added `CartSummary` (item count + total from `selectTotalCount`/`selectTotalPrice`) into the shared `Layout` header actions, visible on both `/` and `/cart`; moved the header count out of the nav link.
- **Options considered:** Where to show the always-visible cart summary with count and totals — header actions (shared layout) vs sticky flyout/drawer; count and total via existing selectors.
- **Decision & justification:** Put the summary (count and total) in the Layout header instead of a sticky flyout so it doesn't cover catalog content and keeps cart totals always visible without extra clicks or UI complexity.
- **Concepts explained:** Layout-level components persist across routes, reusing derived selectors for count and total.
- **TODO:** Cart persistence decision (localStorage) and implementation; unit tests; E2E specs; deploy `base`.

## 2026-12-26 — Cart Persistence: Store-level Sync

- **Did:** Implemented store-level persistence: `cartStorage.ts` (`CART_STORAGE_KEY = 'app-cart'`, `loadCart` with `try/catch` + `isCartItem` guard requiring positive integer `id`/`quantity`, `saveCart`), `preloadedState.cart.items = loadCart()` in `configureStore`, and `cartListener` (`createListenerMiddleware` with a predicate comparing `cart.items` references to save only when the cart changes). Moved the products fetch into `Layout` with an `idle` guard so navigating back does not refetch; `ProductList` is now presentational.
- **Options considered:** Library persistence middleware (`redux-persist`) vs a small store subscription / listener middleware vs a custom hook syncing in `useEffect`; weighed where the sync logic lives (store/domain vs UI lifecycle), rehydration timing before first render, and testability with `preloadedState`/storage mocks (`docs/state-management.md`).
- **Decision & justification:** Sync at the Redux store level (initialState + `store.subscribe` / listener middleware) rather than a custom React hook: persistence logic is encapsulated in the store layer and independent of component lifecycle, initial cart state is rehydrated synchronously before the first render (no empty-counter flicker), and the slice and UI components stay easy to test in isolation with a mocked storage or injected `preloadedState`.
- **Concepts explained:** Synchronous rehydration vs post-render `useEffect` sync, `store.subscribe`/`listenerMiddleware` trade-offs, validating parsed JSON from storage, test isolation via `preloadedState`.
- **TODO:** Testing strategy decision (unit/component tests, API mocking); E2E scope decision and specs; deploy `base`/live link.

## 2026-12-26 — Testing Strategy

- **Did:** Chose the testing approach for unit/integration tests (implementation next): unit tests for reducers/selectors/storage in Vitest + integration tests of components via RTL with an isolated test store, `vi.stubGlobal('fetch')` for the API, and `localStorage` cleared in `beforeEach`.
- **Options considered:** Unit tests of slices/selectors directly vs component tests via RTL (or both levels); API/storage isolation via `fetch` mock vs MSW vs thunk `extraArgument`; weighing coverage, determinism, test isolation, and behaviour-vs-implementation focus (Vitest/RTL links in `docs/README.md`).
- **Decision & justification:** Combined strategy — unit tests for reducers/selectors/storage in Vitest plus integration tests of components through RTL with an isolated test store, `vi.stubGlobal('fetch')`, and `localStorage` cleared in `beforeEach` — to get high coverage, determinism, full isolation between tests without the extra MSW setup, and verification of real user-visible behaviour.
- **Concepts explained:** Test store built with `configureStore` + `preloadedState`, mocking global `fetch`, storage cleanup between tests, testing behaviour rather than implementation.
- **TODO:** Fix `src/App.test.tsx` (Provider + test store, mocked fetch, Router); add unit tests for `cartSlice`, `productsSlice`, `cartSelectors`, `cartStorage`; component tests for theme, product list, cart; meet coverage thresholds.

## 2026-12-26 — Unit & Integration Tests

- **Did:** Added `src/test/testUtils.tsx` (`makeStore(preloadedState?)` with real reducers + cart listener), moved `BrowserRouter` from `App` to `main.tsx` so tests wrap in `MemoryRouter`, added empty/loading/error states and a back link in `Cart`, and wrote unit tests for `cartSlice`/selectors (`cartSlice.test.ts`), `cartStorage` (`cartStorage.test.ts`), and App integration tests with `vi.stubGlobal('fetch')` and `localStorage` cleanup. 11 tests pass; coverage 90.6% statements / 90.15% lines / 76.78% branches / 91.93% functions (above thresholds).
- **Options considered:** Follows the logged combined testing strategy (unit + RTL integration with mocked fetch).
- **Decision & justification:** Per logged strategy — unit tests for reducers/selectors/storage plus integration tests of components with an isolated test store, `vi.stubGlobal('fetch')`, and `localStorage.clear()` in `beforeEach`.
- **Concepts explained:** Test store factory vs singleton store, `MemoryRouter` vs `BrowserRouter`, mocking global fetch, storage cleanup between tests, reading coverage reports.
- **TODO:** E2E scope decision and specs; deploy `base`/live link.

## 2026-12-26 — E2E Scope & Structure

- **Did:** Chose the E2E approach (specs to be written next): four end-to-end journeys — add to cart, change quantity/remove, cart persists across navigation and reload, theme toggle — with the API mocked via `page.route()`, inline `getByRole` locators, and an isolated browser context per test.
- **Options considered:** Which journeys to cover; `localStorage` isolation per test (fresh context vs `addInitScript`/clear); organization as page-object helpers vs inline role selectors; network via `page.route()` stub vs the real API; weighed CI determinism and what each spec actually proves (Playwright links in `docs/README.md`).
- **Decision & justification:** Cover four end-to-end scenarios (add to cart, change quantity/remove, cart persistence across navigation and reload, theme toggle) with an API mock via `page.route()` and inline `getByRole` selectors inside an isolated browser context for full determinism without network dependence and without Page Object overhead.
- **Concepts explained:** Route interception with `page.route`, isolated browser contexts/fixtures, role-based locators, `localStorage` isolation per test, running E2E against the built app (`webServer` build + preview).
- **TODO:** Replace `e2e/example.spec.ts` with the real journey specs; run `pnpm e2e`; deploy `base` + live link.

## 2026-12-26 — E2E Specs

- **Did:** Replaced `e2e/example.spec.ts` with `e2e/shop.spec.ts`: four journey tests (add to cart + summary, change quantity/remove on `/cart`, cart persists across navigation and reload, theme toggle saved to `localStorage`), product API stubbed with `page.route('**/products')` and `route.fulfill({ json })`, inline role/label locators, each test in a fresh isolated context. `pnpm e2e` against the built app (`pnpm build && pnpm preview`): 4/4 passed headlessly.
- **Options considered:** Follows the logged E2E scope & structure decision.
- **Decision & justification:** Per logged decision — four end-to-end journeys, `page.route` API mock, inline `getByRole` locators, isolated contexts for determinism.
- **Concepts explained:** `page.route` fulfilment before navigation, `getByLabel` for `aria-label`, `toHaveAttribute` on `<html>` for theme, reload persistence check, E2E against production build.
- **TODO:** Deployment (`base` in `vite.config.ts` for the chosen host) and live link in the PR.
