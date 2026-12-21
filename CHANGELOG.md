# Decision log — Character Catalog (Task 2)

## 2026-12-15 — Router choice

- **Did:** Chose the routing library the app will be built on.
- **Options considered:** React Router vs TanStack Router. Criteria: the API actually needed (nested layouts, params, search params), the data-loading model, bundle/learning cost, and how it pairs with later state/query choices. Reading: `docs/router.md` → _Getting Started_ / _API Reference_.
- **Decision & justification:** React Router — its built-in hooks (`useSearchParams`, `useParams`) and `Outlet` are enough to drive pagination, search, and master-detail against the Rick & Morty API without complicating the setup.
- **Concepts explained:** none yet.
- **TODO:** decide data vs declarative mode next.

## 2026-12-15 — Routing mode (data vs declarative)

- **Did:** Chose how React Router is wired and where data is loaded.
- **Options considered:** Declarative (`BrowserRouter` + `Routes`/`Route`, fetch inside components) vs Data (`createBrowserRouter` + `RouterProvider`, `loader`/`action`). Criteria: app size, where loading/errors are handled, testability, fit with master-detail and pagination. Reading: `docs/router.md` → _Getting Started_ and the data-router links.
- **Decision & justification:** Declarative — local data loading inside components makes independent spinners/error states for list and detail easy in master-detail, and simplifies unit testing via `MemoryRouter`.
- **Concepts explained:** none yet.
- **TODO:** decide the URL schema for page/search/selected detail next.

## 2026-12-15 — URL schema

- **Did:** Chose how the URL encodes pagination, search, and the selected item.
- **Options considered:** Search params (`?page=2&search=rick&details=1`) vs path params (`/:page/:id`) vs a hybrid. Criteria: shareable/bookmarkable links, back/forward behavior, keeping visible state matching the URL, ease of reading via `useSearchParams`/`useParams`; plus `?page=1` must be present by default and search resets page to 1. Reading: `docs/router.md` → _Basic Routing_ (URL values) and _Hooks_ (`useSearchParams`, `useParams`).
- **Decision & justification:** Hybrid — `/characters/:id?page=1&name=rick` — `:id` in the path renders details naturally via a nested `<Outlet />`, while query params conveniently hold pagination and search state across navigation and link sharing.
- **Concepts explained:** none yet.
- **TODO:** plan the route/component tree before coding; testing strategy and E2E scope still open.

## 2026-12-20 — Search param name reconciled to `name`

- **Did:** Aligned the URL-schema entry with the code, which uses `?name=rick`.
- **Options considered:** Keep `name` in the app URL and fix the log, vs switch the app URL to `search` and map it to the API's `name` when fetching. Criteria: matching the external Rick & Morty API and not misleading, while TASK's `?search=rick` is only an example.
- **Decision & justification:** Keep `name` in the app URL — it doesn't contradict the API and won't mislead, and TASK only gives `search` as an example.
- **Concepts explained:** The app's own URL query params are a design choice separate from the external API's query params.
- **TODO:** unit vs E2E testing strategy and network mocking; E2E scope/structure still open.

## 2026-12-20 — Testing strategy & network mocking

- **Did:** Chose what unit/RTL tests cover and how the network is mocked in them.
- **Options considered:** Narrow unit scope (logic only) vs broad RTL scope with `MemoryRouter` (routing, `/` redirect, 404, pagination, search, detail loading); network mock via `vi.stubGlobal('fetch', …)` vs MSW. Criteria: cheap/stable in jsdom vs what only a browser shows, coverage, extra dependencies, readability. Reading: `docs/README.md` → Vitest / React Testing Library.
- **Decision & justification:** Broad unit/RTL coverage via `MemoryRouter`, with Playwright covering real-browser end-to-end flows (navigation, history, built bundle) — this keeps coverage ≥ 80% without needless duplication. Mock the network with `vi.stubGlobal('fetch', …)` — there are only two simple GET endpoints and it needs no extra dependencies while staying readable.
- **Concepts explained:** `MemoryRouter` for in-memory routing in tests.
- **TODO:** E2E spec structure (page-object helper vs inline selectors) still open.

## 2026-12-20 — E2E scope & structure

- **Did:** Chose how Playwright specs are organized and which journeys they cover.
- **Options considered:** Page-object class/helpers vs inline role-based locators in each spec. Criteria: readability and duplication across ~4 journeys, resilience to markup changes, how much abstraction is justified for a small suite, and keeping assertions on user-visible behavior. Reading: Playwright docs → _Page object models_, _Best practices / Locators_.
- **Decision & justification:** Inline role-based locators (`getByRole`, `getByPlaceholder`) in each spec with a single shared `page.route` network-mock helper — a separate Page Object class is overkill for a small SPA, and semantic locators stay resilient to markup changes while showing user behavior directly. Replace the starter `e2e/example.spec.ts` with scenarios from TASK.md: pagination, opening/closing details via `Outlet`, search resetting to page 1, and 404.
- **Concepts explained:** none yet.
- **TODO:** write the E2E specs.
