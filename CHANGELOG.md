# Decision log — Weather Dashboard (Task 1)

## 2026-12-11 — State tool for the saved-locations collection

- **Did:** Chose the state tool for the saved-locations collection + per-item fetch lifecycle (decision only, no code yet).
- **Options considered:** `useState` vs `useReducer`, weighed by how add/remove/refetch stay consistent as the collection changes, how each item's `idle → loading → success/error` lifecycle is expressed, and how easy the update logic is to unit-test in isolation. Reading: `docs/hooks.md` → Basic Hooks (`useState`), Advanced Hooks (`useReducer`).
- **Decision & justification:** `useReducer` — it manages complex state with multiple interconnected transitions, and using pure functions makes isolated unit tests easier to write.
- **Concepts explained:** What a reducer is; why pure update functions are straightforward to test in isolation.
- **TODO:** Plan the component tree + state shape + actions; then implement the reducer in small steps.
