# Decision log — Weather Dashboard (Task 1)

## 2026-12-11 — State tool for the saved-locations collection

- **Did:** Chose the state tool for the saved-locations collection + per-item fetch lifecycle (decision only, no code yet).
- **Options considered:** `useState` vs `useReducer`, weighed by how add/remove/refetch stay consistent as the collection changes, how each item's `idle → loading → success/error` lifecycle is expressed, and how easy the update logic is to unit-test in isolation. Reading: `docs/hooks.md` → Basic Hooks (`useState`), Advanced Hooks (`useReducer`).
- **Decision & justification:** `useReducer` — it manages complex state with multiple interconnected transitions, and using pure functions makes isolated unit tests easier to write.
- **Concepts explained:** What a reducer is; why pure update functions are straightforward to test in isolation.
- **TODO:** Plan the component tree + state shape + actions; then implement the reducer in small steps.

## 2026-12-11 — Feature folder structure for saved locations

- **Did:** Created `src/features/locations/` for the reducer and `src/types.ts` for domain types; action types live in the reducer file.
- **Options considered:** feature-based vs layer-based vs hybrid folders; action types in a shared `types.ts` vs colocated with the reducer.
- **Decision & justification:** Feature folder + root `types.ts`, with action types in the reducer file — the list logic and its actions change together, while shared domain types (`SavedLocation`, `Units`) are reused across the app, so they live in `src/types.ts`.
- **Concepts explained:** Which files change together, and how that informs where types live.
- **TODO:** None.

## 2026-12-11 — Saved-locations reducer (contract + implementation)

- **Did:** Implemented `locationsReducer` with actions `ADD` / `REMOVE` / `REFETCH_START` / `SET_SUCCESS` / `SET_ERROR`. Tightened types (`ADD` requires `weather`; `SET_SUCCESS` uses `NonNullable`); added a duplicate-id guard on `ADD`.
- **Options considered:** Who owns an item's initial status (component vs reducer); what `REFETCH_START` means (set `loading` vs trigger fetch); immutable `map` + spread vs in-place mutation for per-item updates.
- **Decision & justification:** Reducer owns status — `ADD` sets `status: 'success'` because the search already fetched weather; per-item updates use `map` + spread so new references signal the change to React (immutability).
- **Concepts explained:** Status lifecycle (`idle`/`loading`/`success`/`error`); referential equality and immutability; why StrictMode double-invokes reducers.
- **TODO:** Unit tests for the reducer; fix lint warnings (`no-case-declarations` braces, inline comments in `types.ts`); folder-layout justification.

## 2026-12-11 — UI data flow: props vs Context

- **Did:** Decided how the `useReducer` collection state reaches the UI; chose to move into the UI components next (before tests) so the flow is visible.
- **Options considered:** props drilling vs Context, weighed by tree depth, number of pass-through components, testability and size of the task. Reading: React docs on props/Context (`docs/hooks.md`, `useContext`).
- **Decision & justification:** Props — the tree is only 2–3 levels deep and there are almost no pass-through "transit" components.
- **Concepts explained:** Data flow via props vs Context; what a pass-through component is.
- **TODO:** Sketch the component tree + per-component props, then build from the leaf components up.

## 2026-12-11 — State ownership & search model

- **Did:** Settled where UI state lives and how search/units flow. Planned tree: `App` (reducer + confirmed `searchParams`) → `SearchBar`, `WeatherCard`, `SavedLocations` → `SavedLocationItem`; `ErrorBoundary` deferred.
- **Options considered:** fully-controlled-in-`App` vs local-in-`SearchBar` input/selector; separate `units` in `App` vs `units` captured in the result. Reading: controlled inputs, single source of truth.
- **Decision & justification:** `SearchBar` owns local input/selector state and reports `(query, units)` on submit; `App` stores only the confirmed `searchParams: { query, units } | null` for `useWeather`; `units` is fixed at search time (switching the selector doesn't refetch/change the shown result until a new submit), and `weatherResult.units` is the single source of truth for display and saving.
- **Concepts explained:** Single source of truth; controlled inputs; capturing a value at action time.
- **TODO:** Build `SavedLocationItem` first (leaf), then `SavedLocations`, `WeatherCard`, `SearchBar`.

## 2026-12-11 — Temperature units & the `tempC` field

- **Did:** Decided how temperature is fetched, stored and displayed. Built `SavedLocationItem` and `SearchBar`; `SavedLocations`/`WeatherCard`/`ErrorBoundary` still stubs; `App` not wired yet.
- **Options considered:** (A) always fetch Celsius, store in `tempC`, convert to °F on display; (B) fetch in the selected units (`temperature_unit`), store the API value in `tempC` as-is, display directly. Criteria: field-name honesty vs the fixed contract, where conversion lives, Open-Meteo `temperature_unit`, testability. Reading: Open-Meteo docs `temperature_unit`; `TASK.md` Feature 4.
- **Decision & justification:** Variant B — request in the selected units (`fahrenheit` for imperial, Celsius by default for metric), store the API value in `weather.tempC` as-is and display it directly. Justification: unit math should stay on the API as a single source of truth, avoiding duplicated formulas on the frontend; the `tempC` naming compromise is accepted consciously because the `SavedLocation` shape is fixed by the task.
- **Concepts explained:** Fixed stored shape vs an internal DTO; `temperature_unit`; where conversion belongs.
- **TODO:** Implement `SavedLocations` + `WeatherCard`, wire `App`, then `useWeather`/`useLocalStorage`/`ErrorBoundary` and tests. Fix pending lint/format/a11y (`SearchBarProps` rename, empty stub files, input label).

## 2026-12-11 — Search data fetching: custom `useWeather` hook

- **Did:** Wrapped `SavedLocations` in a valid structure, moved `WeatherResult` into `src/types.ts`, added a Save label. Decided where the search fetch lives.
- **Options considered:** custom `useWeather` hook returning `{ result, isLoading, error }` vs inline `useEffect` in `App`. Criteria: reusability, testability, keeping `App` clean, whether the fetch code is needed elsewhere. Reading: `docs/hooks.md` → Basic Hooks (`useEffect`) and Custom Hooks.
- **Decision & justification:** Custom `useWeather` hook — keeps `App` a UI coordinator without mixing markup with fetch side effects; the fetch-by-coordinates function can be reused for saved-location refetch.
- **Concepts explained:** Separation of concerns; reusing a plain fetch function vs wrapping it in a hook.
- **TODO:** Implement `useWeather` (geocoding + weather) with `useEffect` cleanup; wire `App`; `useLocalStorage`; `ErrorBoundary`; tests.

## 2026-12-11 — App wiring: refetch placement & saved-location id

- **Did:** Implemented `useWeather` (loading/error/AbortController/stale guard, typed API DTOs, exported `fetchCurrentWeather`). Decided where per-item refetch lives and how ids are generated; about to wire `App` (save/remove/refetch).
- **Options considered:** centralized refetch effect / `useRefetchLocations` hook vs a per-item effect inside `SavedLocationItem`; `id` via `crypto.randomUUID()` vs derived from coordinates. Criteria: centralization of effects and cancellation, keeping the leaf presentational, testability; id stability and dedupe against the reducer's `exist` guard.
- **Decision & justification:** dedicated `useRefetchLocations` hook — effects and request cancellation live in one place, `SavedLocationItem` stays presentational, and the hook is easy to test. `id = `${latitude},${longitude}`` — stable per city, and the reducer's `exist` check then actually dedupes (with `randomUUID` it would never trigger).
- **Concepts explained:** Centralized vs distributed effects; stable/idempotent ids vs random ids.
- **TODO:** Implement `useRefetchLocations` (per-item abort, no duplicate requests, no setState after unmount); wire `App` save/remove; `useLocalStorage`; `ErrorBoundary`; tests.

## 2026-12-11 — Persistence approach: localStorage hook

- **Did:** Wired `App` (save/remove/refetch) and implemented `useRefetchLocations` (Map-based per-item abort + dedupe + unmount cleanup). Chose the persistence approach for Feature 5.
- **Options considered:** useState-style `useLocalStorage` vs read-initial + write-on-change over `useReducer` vs a `useLocalStorageReducer` wrapper. Criteria: single source of truth, keeping the reducer pure, reusable serialize/parse/error handling. Reading: `docs/hooks.md` → Custom Hooks; MDN `localStorage`.
- **Decision & justification:** `useLocalStorageReducer` — the reducer stays pure, and reading, writing and corrupt-data handling live in one reusable hook; the useState-style variant would have to be synced with `useReducer`, giving two sources of truth. Layering: `useLocalStorage` is the read/parse/write primitive (satisfies Feature 5's explicit name), and `useLocalStorageReducer` is built on top of it.
- **Concepts explained:** Single source of truth; lazy initialization; persistence as a side effect.
- **TODO:** Implement `useLocalStorage` primitive + `useLocalStorageReducer` (lazy init, corrupt-data fallback, no write before hydration); fix the failing smoke test; `ErrorBoundary`; full tests.

## 2026-12-11 — Persistence implemented; smoke test updated

- **Did:** Implemented `useLocalStorage` (lazy init, `JSON.parse` with fallback + runtime validator `isSavedLocations`, write effect) and `useLocalStorageReducer` on top (dispatching through a functional `setState`). `App` now persists the collection. Updated `App.test.tsx` to assert the real UI; the suite is green.
- **Options considered:** As in the persistence entry — layering chosen (primitive + reducer hook).
- **Decision & justification:** Already recorded — `useLocalStorage` as the read/parse/write primitive with `useLocalStorageReducer` built on it.
- **Concepts explained:** Runtime validation of persisted data; persisting transient UI statuses across reloads.
- **TODO:** `ErrorBoundary` (Feature 7) and full test suite (Feature 8); consider whether transient `loading`/`error` statuses should be persisted/reset on load.

## 2026-12-11 — Error Boundary design (Feature 7)

- **Did:** Decided the Error Boundary design before implementing it.
- **Options considered:** placement (wrap the whole app vs just `WeatherCard` + `SavedLocations`); recovery (retry/reset vs page reload); what is logged vs surfaced; where the test-trigger lives. Reading: `docs/README.md` → Error Boundary (React `Component#catching-rendering-errors`).
- **Decision & justification:** Boundary wraps `WeatherCard` + `SavedLocations` so the search stays usable if they crash; fallback shows a message and a "Try again" that resets without reloading; details go only to `componentDidCatch`, the user sees a generic message without a stack; the test button lives inside the boundary and flips state so the error is thrown during render, because boundaries don't catch errors thrown in `onClick`.
- **Concepts explained:** Boundaries catch errors during render/lifecycle, not in event handlers or async code; the class-only nature of boundaries.
- **TODO:** Implement it; make "Try again" also reset the state that caused the throw (otherwise it re-throws immediately).

## 2026-12-11 — Error Boundary implemented; all checks green

- **Did:** Implemented `ErrorBoundary` (`getDerivedStateFromError` + `componentDidCatch` logging, fallback + "Try again"), `CrashTestButton` (throws during render, lives inside the boundary), wrapped `WeatherCard` + `SavedLocations`; extracted `useSavedLocations`. `tsc`, `lint`, `format`, `test` all pass.
- **Options considered:** As in the Error Boundary design entry.
- **Decision & justification:** As recorded — boundary around the results area; retry resets state; details only in `componentDidCatch`.
- **Concepts explained:** A caught render error unmounts the children, so "Try again" remounts them with fresh state (which is why the crash flag resets).
- **TODO:** Feature 8 — full test suite + coverage (≥80% statements, others ≥50%); deployment.

## 2026-12-11 — Testing strategy (Feature 8)

- **Did:** Agreed the test plan and network-mocking approach before writing tests.
- **Options considered:** what deserves a test (pure reducer/validator, hooks, component behavior, `App` integration) vs an implementation detail; behavior-first RTL queries; mocking the network with `vi.stubGlobal('fetch', vi.fn())` keyed by URL.
- **Decision & justification:** Covered reducer (all actions + `default` + no mutation), `isSavedLocations`, components via roles/text (`SearchBar`, `WeatherCard`, `SavedLocations`/`SavedLocationItem`, `ErrorBoundary`), `App` integration incl. persistence across remount, and hooks (`useLocalStorage`, `useWeather` success/error/cancel, `useRefetchLocations` success/error/no-duplicates/abort). Mock fetch and clean up with `vi.unstubAllGlobals()` + `localStorage.clear()`; target ≥80% statements, others ≥50%.
- **Concepts explained:** Behavior vs implementation detail; role/text queries; network mocking and test cleanup.
- **Re-`ADD` semantics:** re-`ADD` with the same `id` **replaces** the entry with fresh `units`/`weather` (a repeat Save is an explicit user action); the test asserts a single entry with the new data.
- **TODO:** Write the tests; verify coverage (≥80% statements, others ≥50%).

## 2026-12-11 — Test suite added (Feature 8)

- **Did:** Added Vitest + RTL tests for `App` integration (search/save/remove/update success+error), `locationsReducer`, `isSavedLocations`, `ErrorBoundary`, `WeatherCard`, `SearchBar`, `SavedLocationItem`, `useLocalStorage`. Network mocked by URL, `localStorage` cleaned between tests. Coverage: statements 96.98%, branches 76.69%, functions 95%, lines 98.07% (all above thresholds); suite green.
- **Options considered:** Per the recorded testing strategy.
- **Decision & justification:** Behavior-first via roles/text as planned; reducer asserted on pure output.
- **Concepts explained:** Role/text queries, `findBy` for async, mocking `fetch` by URL, spying `console.error`.
- **TODO:** Add tests for persistence across remount, `useLocalStorage` write + validator reject, reducer `default` + non-matching id, and abort/cleanup (Feature 6); clean lint warnings (`require-await`, `max-lines`).

## 2026-12-11 — Test gaps closed

- **Did:** Added: persistence across remount (`App`), `useLocalStorage` write + wrong-type fallback, reducer `default` + non-matching-id cases, `useWeather` abort on unmount and on city change, `useRefetchLocations` abort + no-dispatch-after-unmount. Coverage now statements 98.19%, branches 82.52%, functions 96.66%, lines 98.71%; 37 tests green.
- **Options considered:** The gaps flagged in the review of the first suite.
- **Decision & justification:** Student closed the Feature 5/6 behavior gaps and the reducer edge cases.
- **Concepts explained:** `@ts-expect-error` vs `ts-ignore` for an unreachable union branch; asserting abort/no-dispatch cleanup.
- **TODO:** Run `pnpm format:fix` (two test files are unformatted, `pnpm format` is red); optional lint-warning cleanup; `pnpm build`; deploy.
