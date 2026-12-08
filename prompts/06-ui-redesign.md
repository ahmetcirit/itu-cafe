# 06 · Production-quality UI redesign

```text
You are a senior product designer and frontend engineer.

Context:
The İTÜ Café app works end to end, but the UI looks like a prototype: plain cards, no images,
a basic table for the purchase history. We want a modern, professional look that could ship.
Coffee photos (free licenses) are in frontend/public/images, with credits in public/images/CREDITS.md.

Task:
1. Backend: add a nullable image_url column to the coffees table (DDL + insert scripts),
   expose it as imageUrl in GET /api/coffees and as coffeeImageUrl in the purchase history.
2. Sign-in page: split layout with a full-height coffee photo, a short value proposition
   and a clean form (icons in fields, show/hide password, loading state).
   Do not show demo credentials anywhere in the UI.
3. Café page:
   - Sticky top bar: logo, Menu / Orders links, star pill, avatar with name, Sign out
   - Hero with a photo background, a time-based greeting and a glass "Your stars" card
     with order count and total spent (keep data-testid="star-count")
   - Menu cards with the photo, price tag, description and an Order button with a loading state
   - Order history as a list with thumbnails, relative dates ("Today · 14:32") and a friendly empty state
   - Toast notification after an order, skeleton loading, footer with a "Photo credits" dialog
4. Responsive down to 375 px, visible focus states, reduced-motion support.

Constraints:
- Do NOT add the 10-star reward. It is built live in the demo.
- Fonts must be bundled locally (no Google Fonts at runtime): use @fontsource.
- Allowed new dependencies: @fontsource-variable/inter, @fontsource-variable/fraunces, lucide-react.
- Plain CSS with design tokens (CSS variables) in one file. No CSS framework.
- Credit every photo that needs attribution, in the UI and in CREDITS.md.

Output:
The changed files, a screenshot-level description of each page, and how you verified it.
```
