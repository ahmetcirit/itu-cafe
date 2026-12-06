# 07 · Agent setup: rules, specs, skills and subagents

```text
You are a senior engineer setting up a repository so that AI coding agents can work on it safely.

Context:
The İTÜ Café app works end to end (Spring Boot + React, see README.md). Next we will add a
"free coffee at 10 stars" reward with an agent. Before that, the agent needs the project's
rules and know-how in files, not in our heads.

Task:
1. CLAUDE.md (repo root): short rules loaded in every session.
   - Before any task: read specs/_index.md, read only the specs it points to,
     start the first answer with "Specs read: …".
   - How we work: propose the approach first for non-trivial changes, small steps,
     tests in the same change, update specs with the code, no new dependencies without asking,
     commit or push only when the human explicitly asks.
   - The commands to test, build and start the apps.
2. specs/ (repo root): project knowledge, read on demand.
   - _index.md: a router table "task → which spec files to read".
   - loyalty-rules.md: the business rules the app follows today.
   - rewards-analysis.md: business analysis of the reward: rules, edge cases,
     acceptance criteria (Given / When / Then), out of scope, open questions for the design.
     Business language only. Do not decide the technical design.
   - backend.md, endpoints.md, database.md, frontend.md, testing.md: describe the code as it is now.
3. .claude/skills/: one skill per kind of task, each a SKILL.md with name + description frontmatter,
   numbered steps, a checklist and a "Lessons learned" section:
   add-db-change, add-backend-endpoint, write-unit-tests, add-frontend-feature.
4. .claude/agents/: two subagents with their own context, both pinned to Sonnet with medium effort (model: sonnet, effort: medium):
   - code-reviewer: read-only (Read, Grep, Glob, Bash). Reviews git diff against the specs and
     reports a severity table. Never edits.
   - test-writer: writes and runs unit tests, changes test code only, reports bugs instead of
     weakening tests.
5. .claude/settings.json: allow read-only git commands, tests and the frontend build;
   always ask before git commit and git push; deny reading .env files. File edits still need approval.

Constraints:
- Do NOT implement the reward. Only describe it in rewards-analysis.md.
- Specs must match the current code exactly. Read the code before writing them.
- Keep CLAUDE.md short. Detail goes into specs and skills.
- Index routes to spec files only. Skills are found by their description, not by the index.
- Everything in English.

Output:
The list of files, and for each one a single line saying what it is for.
```
