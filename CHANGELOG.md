# Decision log — Weather Dashboard (Task 1)

## [2026-12-14] - Session 1

- Created working branch `functional-components_Latira` from `functional-components`.
- Initialized local workspace with pnpm dependencies.

## [2026-12-17] - Session 2

- **Did:** Implemented controlled `SearchBar` (city input + metric/imperial selector), `WeatherCard` (loading, error, and result states), and weather fetching via `useEffect` with `AbortController` cleanup in `App`.
- **Options considered:** Managing fetch lifecycle inside `useEffect` with cleanup (`AbortController` vs ignoring stale responses). Reading: `docs/hooks.md` -> Basic Hooks (`useEffect`).
- **Decision & justification:** We use `useEffect` with `AbortController` only when interacting with external systems (in our case, the weather API). Cleanup is needed so that if there is a network delay or something goes wrong, outdated or incorrect data from previous requests won't be saved or displayed. For this, we use the browser's built-in AbortController: whenever the city changes or the page unmounts, we "abort" the previous request before starting a new effect.
- **Concepts explained:** Controlled inputs with `useState`, component props and destructuring, TypeScript type narrowing, and `useEffect` cleanup for network requests.
- **TODO:** Implement Error Boundary (Feature 7), saved locations list with `useReducer` + `useLocalStorage` (Features 4, 5), unit tests (Feature 8), and deploy.
