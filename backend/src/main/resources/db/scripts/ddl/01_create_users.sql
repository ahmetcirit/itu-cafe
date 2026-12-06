-- Users of the İTÜ Café app.
-- DEMO ONLY: passwords are stored as plain text. Never do this in a real system.
CREATE TABLE users (
    id           BIGINT AUTO_INCREMENT PRIMARY KEY,
    username     VARCHAR(50)  NOT NULL UNIQUE,
    password     VARCHAR(100) NOT NULL,
    display_name VARCHAR(100) NOT NULL,
    stars        INT          NOT NULL DEFAULT 0,
    created_at   TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP
);
