-- Coffee menu.
CREATE TABLE coffees (
    id          BIGINT AUTO_INCREMENT PRIMARY KEY,
    name        VARCHAR(100)  NOT NULL UNIQUE,
    description VARCHAR(255)  NOT NULL,
    price       DECIMAL(6, 2) NOT NULL,
    image_url   VARCHAR(255),
    active      BOOLEAN       NOT NULL DEFAULT TRUE
);
