# 05 · React frontend

```text
You are a senior frontend engineer.

Context:
The Spring Boot API is running on http://localhost:8080 and the Vite dev server proxies /api to it.
Endpoints: POST /api/auth/login, GET /api/coffees, GET /api/users/{id},
GET /api/users/{id}/purchases, POST /api/purchases.

Task:
Build a simple, clean UI in English with plain React (function components and hooks):
1. Login page: username and password fields, a "Sign in" button, and an error message on failure.
   Keep the signed-in user in localStorage so a page refresh keeps the session.
2. Café page:
   - Header with the app name "İTÜ Café", "Hi, <display name>" and a "Sign out" button
   - A star card showing the current star count (add data-testid="star-count")
   - The coffee menu as cards: name, description, price in ₺ and a "Buy" button
   - After a purchase, show "Enjoy your <coffee>! +1 star" and refresh the stars and history
   - A purchase history table: coffee, price, stars, date
   - If the menu is empty, show a short "menu is empty" hint

Constraints:
- No UI or state libraries. One small api.js module wraps fetch and surfaces the backend error message.
- Split the UI into small components: LoginPage, CafePage, CoffeeCard, PurchaseHistory.
- Plain CSS in one file, warm coffee colours, responsive card grid.

Output:
The component tree and how to start the frontend.
```
