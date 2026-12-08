# 03 · Backend REST API

```text
You are a senior Java engineer.

Context:
The H2 tables (users, coffees, purchases) are created by the DDL scripts on startup.
Business rule: every coffee purchase earns the user 1 star.

Task:
Implement the backend with JPA entities, repositories, services and REST controllers:

- POST /api/auth/login           body {username, password} -> user {id, username, displayName, stars}
                                  401 with a clear message if the credentials are wrong
- GET  /api/coffees              active coffees, ordered by id
- GET  /api/users/{id}           user with the current star count
- GET  /api/users/{id}/purchases purchase history, newest first
- POST /api/purchases            body {userId, coffeeId} -> 201 with
                                  {id, coffeeName, price, starsEarned, totalStars, purchasedAt}

Constraints:
- Controllers stay thin: no business logic, only call a service.
- Use Java records for request and response DTOs. Never return entities from controllers.
- Validate request bodies with Bean Validation.
- One @RestControllerAdvice maps errors: not found -> 404, wrong credentials -> 401, invalid body -> 400.
  Error body: {"message": "..."}
- The purchase flow is one @Transactional service method: add the star and save the purchase together.
- Inject a java.time.Clock instead of calling LocalDateTime.now() directly, so time is testable.
- No Spring Security. The login is a simple plain-text check, for the demo only.

Output:
The new classes, grouped by layer, and a short curl example for each endpoint.
```
