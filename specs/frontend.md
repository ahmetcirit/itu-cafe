# Frontend

React 18 + Vite in `frontend/`. Plain JavaScript (JSX), no TypeScript, no router, no state library.

## Structure

| File | Role |
|------|------|
| `src/App.jsx` | Shows `LoginPage` or `CafePage`. Keeps the signed-in user in `localStorage` (`itu-cafe-user`). |
| `src/api.js` | The only place that calls the backend. Every call is a method on `api`. Errors become `Error(message)` from the backend body. |
| `src/format.js` | Formatting helpers: `formatPrice`, `formatOrderDate`, `greeting`, `firstName`, `initials`. |
| `src/components/CafePage.jsx` | Page state: menu, stars, purchases, loading, errors, toast. Refreshes everything after an order. |
| `src/components/Hero.jsx` | Greeting and the "Your stars" card (`data-testid="star-count"`). |
| `src/components/CoffeeCard.jsx` | One menu item with photo, price and Order button. |
| `src/components/PurchaseHistory.jsx` | Order history list. |
| `src/components/TopNav.jsx`, `Toast.jsx`, `Footer.jsx`, `CreditsModal.jsx`, `Logo.jsx`, `LoginPage.jsx` | The rest of the UI. |
| `src/styles.css` | All styles, one file. |

## Rules

- New backend calls go into `api.js`. Components never call `fetch` directly.
- Styles use the design tokens in `:root` of `styles.css` (`--caramel`, `--espresso`, `--radius`, ...).
  No CSS framework, no inline colours.
- Icons come from `lucide-react`. Fonts are bundled with `@fontsource` (the app must work offline).
- Every async action has a loading state, a success toast and an error message the user can act on.
- Lists have a loading skeleton and a friendly empty state.
- Elements that tests need get a `data-testid`. Keep the existing ones (`star-count`).
- Layout works down to 375 px wide. Icon-only buttons have an `aria-label`.
- Never show demo credentials in the UI.
- Business rules live in the backend. The UI may show a hint (for example stars left to a reward),
  but the backend always makes the decision.
