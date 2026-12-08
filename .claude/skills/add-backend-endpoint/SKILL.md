---
name: add-backend-endpoint
description: Use when adding or changing a REST endpoint or a business rule in the Spring Boot backend (controller, service, DTO, entity method, exception).
---

# Adding or changing a backend endpoint

## Steps

1. Read `specs/backend.md` and `specs/endpoints.md` if they are not already in context.
2. Agree on the contract first: method, path, request, response, status codes and error messages.
   Write it into `specs/endpoints.md` before the code.
3. **DTOs:** request and response as `record`s in `dto/`. Validate requests with `@NotNull` / `@NotBlank`.
4. **Exception:** a new business rule violation gets its own class in `exception/`
   and a handler in `GlobalExceptionHandler` with the right status. Add it to the errors table in `specs/backend.md`.
5. **Service:** put the rule in the service, as a named constant when it is a number.
   Mark writing methods `@Transactional`. Read, check and write in one transaction.
   If the rule must hold under concurrent requests, protect it in the database (see `specs/backend.md`).
6. **Entity:** change state through a method with a clear name (`user.addStars(1)`), not a setter.
7. **Controller:** thin. `@Valid @RequestBody`, call the service, return the DTO.
   Use `@ResponseStatus(HttpStatus.CREATED)` when it creates something.
8. **Tests:** write unit tests for the service (use the `write-unit-tests` skill or the `test-writer` agent).
9. Update `specs/loyalty-rules.md` when a business rule changed.
10. Run `cd backend && ./mvnw test` and show the result.

## Checklist before you finish

- [ ] No business logic in the controller
- [ ] Errors return `{"message": "..."}` with the right status
- [ ] Tests for the happy path, every rejection and the edge cases
- [ ] `specs/endpoints.md`, `specs/backend.md` and `specs/loyalty-rules.md` up to date

## Lessons learned

When a review catches a mistake, add one line here so it does not happen again.

- After a JPA `@Modifying` update query, entities already loaded in the same transaction keep their old values.
  Use `@Modifying(clearAutomatically = true)` or load the entity again before you build the response,
  or the response shows a stale balance.
- Money in responses always has two decimals, like the prices from the database. `BigDecimal.ZERO` is sent
  as `0`; use `new BigDecimal("0.00")` for a free item.
