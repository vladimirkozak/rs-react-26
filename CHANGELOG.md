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
