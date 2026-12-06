-- Every coffee a user buys. Each purchase earns stars.
CREATE TABLE purchases (
    id           BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id      BIGINT        NOT NULL,
    coffee_id    BIGINT        NOT NULL,
    price        DECIMAL(6, 2) NOT NULL,
    stars_earned INT           NOT NULL,
    purchased_at TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_purchases_user   FOREIGN KEY (user_id)   REFERENCES users (id),
    CONSTRAINT fk_purchases_coffee FOREIGN KEY (coffee_id) REFERENCES coffees (id)
);

CREATE INDEX idx_purchases_user ON purchases (user_id);
