# NoQs | Scan & Order

A food ordering app with a live cart and a multi-step checkout, built with React and Vite.

**Live site:** https://ujjwaldwivedii.github.io/noqs-react/

## Features
- Product catalog with a cart (quantities, totals)
- 3-step checkout: details, review, confirmation
- Cart and checkout draft survive page refreshes
- Server health indicator that checks every 30 seconds

## Project structure
- `src/components`: Catalog, ProductCard, CartSummary, CartItem, CheckoutFlow, HealthStatus
- `src/state`: `cartReducer.js` and `checkoutReducer.js`
- `src/hooks`: `useCart.js`, `useCheckout.js`, `useServerHealth.js`
- `src/utils/storage.js`: localStorage helpers

## Persistence (localStorage)
`src/utils/storage.js` safely reads and writes JSON. `useCart` and `useCheckout`
load saved data once at startup and save it in a `useEffect` whose dependency
array is `[state]`, so it only runs when the state changes. Reads are wrapped in
`try/catch` and validated, so damaged data falls back to defaults.

## Lifecycle (useEffect)
`src/hooks/useServerHealth.js` checks `health.json` when the app mounts and then
every 30 seconds. The cleanup function stops the interval and timeout and aborts
any request in flight (AbortController), so nothing keeps running after unmount.
A 5-second timeout marks the server offline.

## State reduction (useReducer)
Cart changes (ADD, DECREASE, REMOVE, CLEAR) and checkout changes (OPEN, SET_FIELD,
NEXT, BACK, PLACE_ORDER, FINISH) go through reducers. Every case returns a new
object, never mutating the old state. Totals use `useMemo`.

## Run locally
    npm install
    npm run dev

## Deployment
GitHub Pages, built and published by a GitHub Actions workflow on every push to `main`.`.
