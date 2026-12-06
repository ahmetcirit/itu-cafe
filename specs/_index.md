# Spec index

Read this file first. Then read **only** the files listed for your task, not the whole folder.

| Task | Read |
|------|------|
| Business rules: users, menu, purchases, stars | `loyalty-rules.md` |
| The free coffee reward (10 stars) | `rewards-analysis.md`, `loyalty-rules.md`, `backend.md`, `endpoints.md`, `database.md` |
| New or changed REST endpoint | `endpoints.md`, `backend.md` |
| Service, entity, repository or error handling change | `backend.md` |
| New table, column, index or demo data | `database.md` |
| UI change | `frontend.md`, plus `endpoints.md` if it calls the API |
| Writing or changing tests | `testing.md` |
| Reviewing a change | The specs for the area it touches, plus `testing.md` |

## Files

| File | What it holds |
|------|---------------|
| `loyalty-rules.md` | The business rules the app follows today |
| `rewards-analysis.md` | Analysis of the free coffee reward: rules, edge cases, acceptance criteria. Not built yet. |
| `backend.md` | Backend layers, conventions, errors, transactions, time |
| `endpoints.md` | The REST API contract |
| `database.md` | Tables, columns and how the SQL scripts work |
| `frontend.md` | UI structure, styling and UX rules |
| `testing.md` | How we write and run tests |
