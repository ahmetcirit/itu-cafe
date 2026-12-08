---
name: add-db-change
description: Use when adding or changing a table, column, index or demo data in the H2 database, through the DDL/DML scripts under backend/src/main/resources/db/scripts.
---

# Adding a database change

## Steps

1. Read `specs/database.md` if it is not already in context.
2. **Schema change (DDL):** create a new file in `db/scripts/ddl/` with the next number,
   for example `04_alter_purchases_add_reward.sql`. Never edit an existing DDL script.
3. **Demo data (DML):** edit or add a file in `db/scripts/dml/`. Keep inserts readable, one row per line.
4. Start the file with a one-line comment saying what it does.
5. Register every new file in `backend/src/main/resources/application.yml`
   under `spring.sql.init.schema-locations` or `data-locations`, in the right order.
6. Mirror column changes in the JPA entity (`@Column(name = "...", nullable = ...)`).
   Give a new NOT NULL column a `DEFAULT` so existing rows stay valid.
7. Update the table section in `specs/database.md`.
8. Run `cd backend && ./mvnw test`. The context test runs every script, so a broken one fails here.

## Checklist before you finish

- [ ] New script numbered and listed in `application.yml`
- [ ] Entity matches the table
- [ ] `specs/database.md` updated
- [ ] Tests pass

## Lessons learned

- A script missing from `application.yml` never runs, and nothing warns you. Always check step 5.
