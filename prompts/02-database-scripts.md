# 02 · Database and SQL scripts

```text
You are a senior Java engineer.

Context:
The Spring Boot skeleton in backend/ is ready. We use an H2 in-memory database.

Task:
1. Configure H2 in application.yml:
   - URL: jdbc:h2:mem:itucafe;DB_CLOSE_DELAY=-1, user "sa", empty password
   - Enable the H2 console at /h2-console
2. Create SQL scripts under src/main/resources/db/scripts:
   - ddl/  one CREATE TABLE script per table:
       01_create_users.sql     users(id, username unique, password, display_name, stars default 0, created_at)
       02_create_coffees.sql   coffees(id, name unique, description, price, active default true)
       03_create_purchases.sql purchases(id, user_id FK, coffee_id FK, price, stars_earned, purchased_at)
   - dml/  insert scripts, kept separate from the table scripts:
       01_insert_users.sql     three demo users with plain-text passwords
       02_insert_coffees.sql   six coffees: Espresso, Americano, Latte, Cappuccino, Flat White, Turkish Coffee
3. Run the scripts on every startup (spring.sql.init), in a fixed order:
   first the DDL scripts (schema-locations), then the insert scripts (data-locations).

Constraints:
- Hibernate must not create tables: ddl-auto = none. The DDL scripts are the source of truth.
- Plain-text passwords are acceptable ONLY because this is a demo. Add a clear comment saying so.

Output:
The scripts and the application.yml changes.
```
