# Decision log — Mini-shop (Task 3)

## 2026-12-22 — Store Shape & Slices

- **Did:** Designed store shape with separate cart and products slices, normalized cart items (storing IDs + quantities), and derived totals via selectors.
- **Options considered:** Normalization vs denormalization in cart state, derived state vs stored totals (`docs/state-management.md`).
- **Decision & justification:** Хранить только id и quantity в корзине и вычислять итоговые суммы через селекторы — лучшая практика в Redux, исключающая дублирование данных и упрощающая персистентность.
- **Concepts explained:** Normalized state, derived state / selectors.
- **TODO:** Implement Redux store, slices, and React Context for theme.

## 2026-12-22 — State Library Choice

- **Did:** Chose Redux Toolkit for global state management.
- **Options considered:** Redux Toolkit vs Zustand, weighed against boilerplate, selective subscriptions, persistence middleware, and future query integration (`docs/state-management.md`).
- **Decision & justification:** Redux Toolkit — задает строгую предсказуемую архитектуру через слайсы и редьюсеры, упрощает отладку сложных изменений состояния и обеспечивает бесшовную интеграцию с RTK Query для работы с API в следующем задании.
- **Concepts explained:** Global state store, slices, reducers, and selective subscriptions.
- **TODO:** Set up Redux Toolkit store and initial slices for products and cart.
