# İTÜ Café ☕

A coffee loyalty demo app for students. Sign in, order coffee, and earn **1 star for every cup**.

Built for the talk **"Building Production-Ready Software with AI Agents"** (İTÜ, 7 December).
The base app was built with an AI coding agent from the prompts in [`prompts/`](prompts/).
During the talk, a new feature is added live with the same agent.

## Features

- Sign in with a username and password
- A coffee menu with photos, prices and descriptions
- Order a coffee and earn a star
- See your stars, order count and total spent
- Order history, newest first
- Responsive UI that works down to phone width (375 px)

## Tech stack

| Part | Tech | Port |
|------|------|------|
| `backend/` | Java 21, Spring Boot 3.5, Spring Data JPA, H2 (in-memory), JUnit 5, Mockito | 8080 |
| `frontend/` | React 18, Vite 6, plain CSS with design tokens, lucide-react icons | 5173 |
| `prompts/` | The English prompts used to build the app, step by step | |

## Project structure

```text
itu-cafe/
├── backend/                     Spring Boot REST API
│   └── src/main/resources/
│       ├── application.yml
│       └── db/scripts/
│           ├── ddl/             CREATE TABLE scripts
│           └── dml/             demo users and the coffee menu
├── frontend/                    React app (Vite)
│   ├── public/images/           coffee photos and CREDITS.md
│   └── src/components/          pages and UI components
├── prompts/                     prompts 01–06 used to build the app
├── start-all.cmd                starts the backend and frontend
├── start-backend.cmd
├── start-frontend.cmd
└── stop-all.cmd                 stops both
```

## Getting started

### Requirements

- **JDK 21**
- **Node.js 18+** and npm
- No database to install. H2 runs in memory.

### Quick start (Windows)

From the project root:

```powershell
.\start-all.cmd
```

| Script | What it does |
|---|---|
| `start-all.cmd` | Opens two windows: backend (8080) and frontend (5173) |
| `start-backend.cmd` | Backend only. Sets `JAVA_HOME` to JDK 21 if found, then runs `mvnw spring-boot:run` |
| `start-frontend.cmd` | Frontend only. Runs `npm install` on the first run, then `npm run dev` |
| `stop-all.cmd` | Stops whatever is listening on ports 8080 and 5173 |

Then open http://localhost:5173 and sign in with one of the demo users below.

### Manual start

Backend:

```powershell
cd backend
.\mvnw.cmd spring-boot:run
```

If `JAVA_HOME` points to an older JDK, set it first:

```powershell
$env:JAVA_HOME = 'C:\Program Files\Java\jdk-21'
```

Frontend (in a second terminal):

```powershell
cd frontend
npm install
npm run dev
```

On macOS or Linux, use `./mvnw spring-boot:run` for the backend.

## Database and demo data

The database is in-memory, so **all data is lost when the backend stops**.
On every start, `spring.sql.init` rebuilds it from `backend/src/main/resources/db/scripts/`:

1. `ddl/` creates the tables: `users`, `coffees`, `purchases`
2. `dml/` inserts the demo users and the coffee menu

H2 console: http://localhost:8080/h2-console
(JDBC URL `jdbc:h2:mem:itucafe`, user `sa`, empty password).

### Demo users

Passwords are stored as plain text. **This is for the demo only. Never do this in a real system.**

| Username | Password | Name |
|----------|----------|------|
| ahmet | ahmet123 | Ahmet Cirit |
| mehmet | mehmet123 | Mehmet Demir |
| zeynep | zeynep123 | Zeynep Kaya |

## API

| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/auth/login` | `{username, password}` → the user with their stars |
| GET | `/api/coffees` | The active coffee menu, with `imageUrl` |
| GET | `/api/users/{id}` | A user and their current stars |
| GET | `/api/users/{id}/purchases` | Purchase history, newest first |
| POST | `/api/purchases` | `{userId, coffeeId}` → buys a coffee and adds 1 star |

Errors return an HTTP status with a body like `{"message": "Invalid username or password"}`.

## Tests

```powershell
cd backend
.\mvnw.cmd test
```

Unit tests cover login and purchases (JUnit 5 + Mockito). A Spring context test checks that the app starts.

## How it was built

The app was built by an AI coding agent from the prompts below. Each prompt uses the same structure:
role, context, task, constraints and output.

| # | Prompt | Result |
|---|--------|--------|
| 01 | [Project setup](prompts/01-project-setup.md) | Folder layout, Spring Boot and Vite projects |
| 02 | [Database scripts](prompts/02-database-scripts.md) | DDL and DML scripts, loaded on startup |
| 03 | [Backend API](prompts/03-backend-api.md) | Entities, services and REST endpoints |
| 04 | [Unit tests](prompts/04-unit-tests.md) | JUnit 5 + Mockito tests |
| 05 | [Frontend](prompts/05-frontend-react.md) | React UI connected to the API |
| 06 | [UI redesign](prompts/06-ui-redesign.md) | Production-quality UI with photos |
| 07 | [Agent setup](prompts/07-agent-setup.md) | Rules, specs, skills and subagents for the agent |

Every change the agent made was reviewed by a human before it was kept.

## Working with the AI agent

The repository carries the context an agent needs, so it does not depend on what is in our heads.

| Path | What it is | When the agent loads it |
|------|------------|-------------------------|
| [`CLAUDE.md`](CLAUDE.md) | Short rules: read the specs first, propose before editing, small steps, tests in the same change | Every session, automatically |
| [`specs/_index.md`](specs/_index.md) | Router: which spec to read for which task | First thing in every task (a rule in `CLAUDE.md`) |
| [`specs/`](specs/) | Project knowledge: business rules, API contract, database, frontend and test conventions | Only the files the index points to |
| [`specs/rewards-analysis.md`](specs/rewards-analysis.md) | Business analysis of the free coffee reward, with acceptance criteria | When the reward is built |
| [`.claude/skills/`](.claude/skills/) | Step-by-step know-how: `add-db-change`, `add-backend-endpoint`, `write-unit-tests`, `add-frontend-feature` | When a task matches the skill's description |
| [`.claude/agents/`](.claude/agents/) | Subagents with their own context: `code-reviewer` (read-only) and `test-writer` | When the main agent hands work to them |
| [`.claude/settings.json`](.claude/settings.json) | Permissions: tests and read-only git allowed, `git commit` and `git push` always ask, edits need approval | Every session |

Personal settings (for example `JAVA_HOME`) go in `.claude/settings.local.json`, which is not committed.

## Not included on purpose

The **"free coffee at 10 stars"** reward. It is built live during the talk.

## Photos and fonts

- Coffee photos are from [Wikimedia Commons](https://commons.wikimedia.org). Authors and licenses are listed in
  [`frontend/public/images/CREDITS.md`](frontend/public/images/CREDITS.md) and in the app under **Photo credits**.
- Fonts (Inter, Fraunces) and icons (lucide-react) are installed with npm, so the app works offline.
