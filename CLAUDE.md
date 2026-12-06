# İTÜ Café: agent rules

Coffee loyalty demo app. Students sign in, order coffee and earn stars.
Backend: Spring Boot 3.5, Java 21, JPA, H2 in-memory (`backend/`). Frontend: React 18 + Vite (`frontend/`).

## Before any task

1. Read `specs/_index.md`.
2. Read only the spec files it points to for this task.
3. Start your first answer with `Specs read: <file>, <file>`.

## How we work

- For anything bigger than a small fix, propose the approach first: options, trade-offs and risks.
  Wait for the human to approve before you edit.
- Work in small steps. Each edit does one thing, so the human can review every diff.
- Tests come in the same change as the code. Run them and show the result before you say you are done.
- When you change a rule, contract or table that a spec describes, update that spec in the same change.
- Prefer what Spring Boot and React already give us over custom code.
- Do not add a dependency without asking first.
- Commit or push only when the human explicitly asks. When a task is done, stop so the human can review the diff.

## Commands

| What | Command (run from the repo root) |
|------|----------------------------------|
| Backend tests | `cd backend && ./mvnw test` (Windows: `.\mvnw.cmd test`). Needs JDK 21 in `JAVA_HOME`. |
| Frontend build | `cd frontend && npm run build` |
| Start both apps | `start-all.cmd` (backend 8080, frontend 5173). Stop with `stop-all.cmd`. |

The database is rebuilt from the SQL scripts on every backend start. `./mvnw test` also loads them,
so a broken script fails the build.
