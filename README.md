# NoQs | Scan & Order

A food ordering catalog with a live cart, built with React and Vite.

**Live site:** https://ujjwaldwivedii.github.io/noqs-react/

## Components
- `Catalog`: groups products by category
- `ProductCard`: shows one product and its Add button
- `CartSummary`: shows the cart and totals
- `CartItem`: one cart row with quantity controls

## State management
`src/hooks/useCart.js` holds the cart using `useState`, with immutable updates.
Total items and total price are computed with `useMemo`.

## Data flow
`App` passes data and callbacks down as props. Clicking Add in `ProductCard`
calls `addToCart`, which updates the cart state used by `App`.

## Run locally
    npm install
    npm run dev

Then open the address shown in the terminal.

## Deployment
Hosted on GitHub Pages. A GitHub Actions workflow builds and publishes
the site on every push to `main`.