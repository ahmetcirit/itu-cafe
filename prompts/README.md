# Prompts: building the base app

These are the prompts we gave the AI agent in the **first stage** to build the basic İTÜ Café app.
They were run one by one, in this order. After each prompt, we reviewed the diff before moving on.

| # | File | What it builds |
|---|------|----------------|
| 1 | [01-project-setup.md](01-project-setup.md) | Repository layout, Spring Boot + React skeletons |
| 2 | [02-database-scripts.md](02-database-scripts.md) | H2 in-memory DB, table scripts and insert scripts |
| 3 | [03-backend-api.md](03-backend-api.md) | REST API: login, menu, purchases, stars |
| 4 | [04-unit-tests.md](04-unit-tests.md) | JUnit 5 + Mockito unit tests |
| 5 | [05-frontend-react.md](05-frontend-react.md) | React UI: login page, menu, star counter, history |
| 6 | [06-ui-redesign.md](06-ui-redesign.md) | Production-quality redesign: coffee photos, hero, order history |
| 7 | [07-agent-setup.md](07-agent-setup.md) | Agent setup: `CLAUDE.md`, `specs/`, skills and subagents |

## What is intentionally missing

The **"free coffee at 10 stars"** reward is not in the base app. We add it live during the demo.
The agent uses the setup from prompt 7: it reads the rules and specs, uses the skills,
and hands the work to the `test-writer` and `code-reviewer` subagents.

## How we wrote these prompts

Each prompt follows the same shape from the talk:

- **Role**: who the agent should act as
- **Context**: what already exists
- **Task**: one clear piece of work
- **Constraints**: what it must and must not do
- **Output**: what we expect back
