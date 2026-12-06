---
name: add-frontend-feature
description: Use when changing the React UI in frontend/, such as a new component, a new API call, new state on the café page, or styling.
---

# Adding a frontend feature

## Steps

1. Read `specs/frontend.md` (and `specs/endpoints.md` if the feature calls the API).
2. **API:** add a method to `api` in `src/api.js`. Components never call `fetch` directly.
3. **State:** keep page state in `CafePage.jsx`. After an action that changes data, call `refresh()`
   so stars, menu and history stay in sync with the backend.
4. **Component:** small, one job, in `src/components/`. Pass data and callbacks as props.
5. **States:** loading (spinner or skeleton), success (toast), error (message from the backend), empty.
6. **Styling:** add classes to `src/styles.css` using the design tokens in `:root`. No inline colours.
7. **Test hooks:** add `data-testid` to elements a test will check. Keep the existing ones.
8. **Accessibility:** buttons have readable text or an `aria-label`. It must work at 375 px wide.
9. Run `cd frontend && npm run build`. Then check it in the browser at http://localhost:5173.

## Checklist before you finish

- [ ] The backend decides the business rule. The UI only shows it.
- [ ] Loading, success, error and empty states
- [ ] Build passes, checked in the browser, desktop and phone width

## Lessons learned

_None yet._
