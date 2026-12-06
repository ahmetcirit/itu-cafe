# 01 · Project setup

```text
You are a senior full-stack engineer.

Context:
We are building "İTÜ Café", a small coffee loyalty demo app for a university talk.
Students sign in, buy coffee and earn stars. The repository is empty.

Task:
Create the project skeleton as a monorepo with two folders:
- backend/: Spring Boot 3.5, Java 21, Maven (with the Maven wrapper)
  Dependencies: Web, Data JPA, Validation, H2, Test.
  Base package: com.example.itucafe
- frontend/: React 18 with Vite, plain JavaScript (no TypeScript).
  Configure the Vite dev server on port 5173 and proxy /api to http://localhost:8080.

Constraints:
- Keep it minimal. No extra libraries (no Lombok, no UI frameworks, no state libraries).
- Use a layered backend structure: controller, service, repository, entity, dto, exception.
- Add a root .gitignore for Java, Maven, Node and IDE files.

Output:
The file tree you created and the commands to run each part.
```
