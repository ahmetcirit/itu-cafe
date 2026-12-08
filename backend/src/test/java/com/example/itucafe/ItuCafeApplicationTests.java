package com.example.itucafe;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.jdbc.core.JdbcTemplate;

import static org.assertj.core.api.Assertions.assertThat;

@SpringBootTest
class ItuCafeApplicationTests {

    @Autowired
    private JdbcTemplate jdbcTemplate;

    @Test
    void createsTablesFromDdlScripts() {
        Integer tables = jdbcTemplate.queryForObject(
                "SELECT COUNT(*) FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_SCHEMA = 'PUBLIC' AND TABLE_NAME IN ('USERS', 'COFFEES', 'PURCHASES')",
                Integer.class);

        assertThat(tables).isEqualTo(3);
    }
}
