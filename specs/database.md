# Database

H2 in-memory (`jdbc:h2:mem:itucafe`). **All data is lost when the backend stops.**
Hibernate never creates tables (`ddl-auto: none`). The SQL scripts are the only source of the schema.

## How the scripts run

On every start (and in `./mvnw test`), `spring.sql.init` in `application.yml` runs:

1. `schema-locations`: the DDL scripts in `db/scripts/ddl/`, in the listed order
2. `data-locations`: the DML scripts in `db/scripts/dml/`, in the listed order

A script that is not listed in `application.yml` **never runs**.

## Script rules

- File name: `NN_verb_subject.sql`, numbered in order. Examples: `04_alter_purchases_add_reward.sql`, `03_insert_rewards.sql`.
- **Never edit an existing DDL script.** Add a new numbered one (`ALTER TABLE ...`).
  In production these would be migrations that already ran.
- Demo data (DML) may be edited.
- Start each script with a one-line comment saying what it does.
- Every new script is added to `application.yml` in the right order.
- Every column change is mirrored in the JPA entity and in this file.

## Tables

### users

| Column | Type | Notes |
|--------|------|-------|
| id | BIGINT | Primary key, auto increment |
| username | VARCHAR(50) | Unique, not null |
| password | VARCHAR(100) | Not null. Plain text, DEMO ONLY |
| display_name | VARCHAR(100) | Not null |
| stars | INT | Not null, default 0. Current star balance |
| created_at | TIMESTAMP | Not null, default now |

### coffees

| Column | Type | Notes |
|--------|------|-------|
| id | BIGINT | Primary key, auto increment |
| name | VARCHAR(100) | Unique, not null |
| description | VARCHAR(255) | Not null |
| price | DECIMAL(6,2) | Not null |
| image_url | VARCHAR(255) | Nullable. Path under `frontend/public`, e.g. `/images/coffees/latte.jpg` |
| active | BOOLEAN | Not null, default true. Inactive coffees are hidden and cannot be ordered |

### purchases

| Column | Type | Notes |
|--------|------|-------|
| id | BIGINT | Primary key, auto increment |
| user_id | BIGINT | FK → users.id, indexed |
| coffee_id | BIGINT | FK → coffees.id |
| price | DECIMAL(6,2) | Price paid at the time of purchase |
| stars_earned | INT | Stars earned by this purchase |
| purchased_at | TIMESTAMP | Not null, from the app `Clock` |

## Demo data

- Users: `ahmet`, `mehmet`, `zeynep` (see `dml/01_insert_users.sql`). All start with 0 stars.
- Menu: 6 coffees with photos (see `dml/02_insert_coffees.sql`).
