package com.crm.multitenancy;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.flywaydb.core.Flyway;
import org.springframework.stereotype.Service;

import javax.sql.DataSource;

/**
 * Service responsible for provisioning and migrating tenant schemas.
 * When a new tenant registers, this service creates their isolated schema
 * and applies all migrations to it.
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class TenantSchemaService {

    private final DataSource dataSource;

    /**
     * Creates a new schema for the given tenant and applies all tenant-specific migrations.
     * This is called during tenant onboarding to provision their isolated database schema.
     *
     * @param tenantId the unique identifier for the tenant (used as schema name)
     */
    public void createTenantSchema(String tenantId) {
        String schema = sanitizeSchemaName(tenantId);
        log.info("Provisioning schema for tenant: {}", schema);

        Flyway flyway = Flyway.configure()
                .dataSource(dataSource)
                .schemas(schema)
                .locations("classpath:db/migration/tenant")
                .baselineOnMigrate(true)
                .load();

        flyway.migrate();
        log.info("Schema provisioned successfully for tenant: {}", schema);
    }

    /**
     * Applies pending migrations to an existing tenant schema.
     * Used during application upgrades to evolve tenant schemas.
     *
     * @param tenantId the tenant identifier
     */
    public void migrateTenantSchema(String tenantId) {
        String schema = sanitizeSchemaName(tenantId);
        log.info("Migrating schema for tenant: {}", schema);

        Flyway flyway = Flyway.configure()
                .dataSource(dataSource)
                .schemas(schema)
                .locations("classpath:db/migration/tenant")
                .baselineOnMigrate(true)
                .load();

        flyway.migrate();
    }

    private String sanitizeSchemaName(String tenantId) {
        // Only allow alphanumeric and underscores to prevent SQL injection
        return tenantId.replaceAll("[^a-zA-Z0-9_]", "_").toLowerCase();
    }
}
