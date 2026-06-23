# Multi-Tenant SaaS CRM

A production-grade, multi-tenant Customer Relationship Management system built with Java 21 and Spring Boot 3.2. Implements **schema-per-tenant** data isolation, JWT authentication with RBAC, sales pipeline management, and real-time analytics.

## Architecture Overview

```
┌─────────────────────────────────────────────────────────────────────┐
│                          API Gateway / Load Balancer                  │
└─────────────────────────────┬───────────────────────────────────────┘
                              │
┌─────────────────────────────▼───────────────────────────────────────┐
│                     Spring Boot Application                          │
│                                                                      │
│  ┌──────────┐  ┌──────────────┐  ┌──────────────┐  ┌────────────┐  │
│  │  Tenant  │  │     JWT      │  │    Rate      │  │   Audit    │  │
│  │  Filter  │──│  Auth Filter │──│   Limiter    │──│   Logger   │  │
│  └──────────┘  └──────────────┘  └──────────────┘  └────────────┘  │
│                                                                      │
│  ┌──────────────────────────────────────────────────────────────┐   │
│  │                    REST Controllers                           │   │
│  │  Auth │ Contacts │ Companies │ Deals │ Activities │ Dashboard │   │
│  └──────────────────────────┬───────────────────────────────────┘   │
│                             │                                        │
│  ┌──────────────────────────▼───────────────────────────────────┐   │
│  │                     Service Layer                             │   │
│  │  Business Logic │ Validation │ Caching │ Event Publishing     │   │
│  └──────────────────────────┬───────────────────────────────────┘   │
│                             │                                        │
│  ┌──────────────────────────▼───────────────────────────────────┐   │
│  │                   Repository Layer (JPA)                      │   │
│  └──────────────────────────┬───────────────────────────────────┘   │
│                             │                                        │
│  ┌──────────────────────────▼───────────────────────────────────┐   │
│  │              Multi-Tenant Connection Router                    │   │
│  │         (TenantIdentifierResolver + ConnectionProvider)       │   │
│  └───────────┬──────────────────────────────────┬───────────────┘   │
└──────────────┼──────────────────────────────────┼───────────────────┘
               │                                  │
┌──────────────▼──────────┐          ┌────────────▼────────────┐
│     PostgreSQL           │          │        Redis             │
│                          │          │                          │
│  ┌─────────────────┐    │          │  - Session Cache         │
│  │  public schema  │    │          │  - Entity Cache          │
│  │  (tenants table)│    │          │  - Rate Limit Counters   │
│  ├─────────────────┤    │          └──────────────────────────┘
│  │ tenant_acme     │    │
│  │ tenant_globex   │    │
│  │ tenant_initech  │    │
│  │  (isolated CRM  │    │
│  │   data per org) │    │
│  └─────────────────┘    │
└──────────────────────────┘
```

## Key Features

### Multi-Tenancy (Schema-Per-Tenant)
- Complete data isolation between organizations using PostgreSQL schemas
- Automatic schema provisioning on tenant registration via Flyway
- Tenant context propagation across async threads
- Cross-tenant access prevention at the JWT filter level

### Authentication & Authorization
- JWT-based stateless authentication with access + refresh tokens
- Role-Based Access Control (ADMIN, MANAGER, SALES_REP, VIEWER)
- Method-level security with `@PreAuthorize`
- Tenant claim embedded in tokens to prevent cross-tenant access

### CRM Capabilities
- **Contacts/Leads** - Full lifecycle management (NEW → QUALIFIED → CONVERTED)
- **Companies** - Account management with industry and revenue tracking
- **Deals/Pipeline** - Stage-based sales pipeline (LEAD → QUALIFIED → PROPOSAL → NEGOTIATION → CLOSED)
- **Activities** - Call, email, meeting, task logging with due dates
- **Dashboard** - Real-time KPIs, pipeline analytics, win rate calculations

### Production-Grade Patterns
- Per-tenant rate limiting (token bucket algorithm via Bucket4j)
- Redis caching with configurable TTL per entity type
- Async audit logging with before/after state capture
- Global exception handling with structured error responses
- Database versioning with Flyway migrations
- Optimistic locking (`@Version`) to prevent concurrent update issues
- JPA auditing (createdAt, updatedAt, createdBy, updatedBy)

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Language | Java 21 |
| Framework | Spring Boot 3.2.5 |
| Security | Spring Security 6 + JWT (jjwt 0.12) |
| Database | PostgreSQL 16 |
| ORM | Hibernate 6 / Spring Data JPA |
| Migrations | Flyway |
| Caching | Redis 7 + Spring Cache |
| Rate Limiting | Bucket4j |
| API Docs | SpringDoc OpenAPI 3 (Swagger UI) |
| Build | Maven + Multi-stage Docker |
| Testing | JUnit 5, Testcontainers |

## Project Structure

```
src/main/java/com/crm/
├── CrmApplication.java              # Entry point
├── config/                           # Configuration classes
│   ├── AsyncConfig.java             # Tenant-aware async executor
│   ├── AuditorAwareConfig.java      # JPA audit user resolution
│   ├── OpenApiConfig.java           # Swagger/OpenAPI setup
│   ├── RateLimitInterceptor.java    # HTTP rate limit enforcement
│   ├── RedisConfig.java             # Cache manager with TTL config
│   └── WebMvcConfig.java            # Interceptor registration
├── controller/                       # REST API endpoints
│   ├── AuthController.java          # Login, register, refresh
│   ├── TenantController.java        # Tenant onboarding
│   ├── ContactController.java       # Contact CRUD + search
│   ├── CompanyController.java       # Company CRUD + search
│   ├── DealController.java          # Deal CRUD + pipeline stage moves
│   ├── ActivityController.java      # Activity logging
│   └── DashboardController.java     # Analytics & KPIs
├── dto/                              # Data Transfer Objects
│   ├── auth/                        # Auth request/response DTOs
│   ├── ContactDTO.java
│   ├── CompanyDTO.java
│   ├── DealDTO.java
│   ├── ActivityDTO.java
│   └── DashboardDTO.java
├── entity/                           # JPA Entities
│   ├── BaseEntity.java              # Audited base with UUID
│   ├── Tenant.java                  # Public schema
│   ├── User.java                    # Tenant-scoped
│   ├── Contact.java
│   ├── Company.java
│   ├── Deal.java
│   ├── Activity.java
│   └── AuditLog.java
├── exception/                        # Error handling
│   ├── ApiError.java                # Structured error response
│   ├── GlobalExceptionHandler.java  # @RestControllerAdvice
│   ├── BusinessException.java
│   ├── ResourceNotFoundException.java
│   └── RateLimitExceededException.java
├── multitenancy/                     # Multi-tenant infrastructure
│   ├── TenantContext.java           # ThreadLocal tenant holder
│   ├── TenantFilter.java           # HTTP filter (X-Tenant-ID header)
│   ├── TenantIdentifierResolver.java
│   ├── TenantConnectionProvider.java # Schema switching
│   ├── TenantSchemaService.java     # Flyway-based provisioning
│   └── TenantAwareTaskDecorator.java # Async propagation
├── repository/                       # Data access layer
├── security/                         # Auth infrastructure
│   ├── SecurityConfig.java          # Filter chain + CORS + RBAC
│   ├── JwtService.java             # Token gen/validation
│   ├── JwtAuthenticationFilter.java # Token extraction + validation
│   ├── CrmUserDetails.java
│   └── CrmUserDetailsService.java
└── service/                          # Business logic
    ├── AuthService.java             # Login, register, tenant onboard
    ├── ContactService.java
    ├── CompanyService.java
    ├── DealService.java
    ├── ActivityService.java
    ├── DashboardService.java
    ├── AuditService.java            # Async audit logging
    └── RateLimiterService.java      # Per-tenant token bucket
```

## Getting Started

### Prerequisites
- Java 21+
- Docker & Docker Compose
- Maven 3.9+ (or use included wrapper)

### Quick Start

```bash
# Clone the repository
git clone https://github.com/yourusername/multi-tenant-saas-crm.git
cd multi-tenant-saas-crm

# Start all services (PostgreSQL, Redis, App)
docker-compose up -d

# Application will be available at:
# API:     http://localhost:8080/api
# Swagger: http://localhost:8080/api/swagger-ui.html
# Health:  http://localhost:8080/api/actuator/health
```

### Local Development (without Docker)

```bash
# Start PostgreSQL and Redis (using Docker)
docker-compose up -d postgres redis

# Run the application
./mvnw spring-boot:run -Dspring-boot.run.profiles=dev

# Or with environment variables
export DB_HOST=localhost DB_PORT=5432 DB_NAME=crm_db
export DB_USERNAME=postgres DB_PASSWORD=postgres
export REDIS_HOST=localhost REDIS_PORT=6379
./mvnw spring-boot:run
```

## API Usage Examples

### 1. Register a New Tenant (Organization)

```bash
curl -X POST http://localhost:8080/api/tenants/register \
  -H "Content-Type: application/json" \
  -d '{
    "companyName": "Acme Corp",
    "subdomain": "acme",
    "adminEmail": "admin@acme.com",
    "adminPassword": "SecurePass123",
    "adminFirstName": "John",
    "adminLastName": "Doe",
    "industry": "Technology"
  }'
```

### 2. Login

```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@acme.com",
    "password": "SecurePass123",
    "tenantId": "tenant_acme"
  }'
```

### 3. Create a Contact

```bash
curl -X POST http://localhost:8080/api/contacts \
  -H "Authorization: Bearer <token>" \
  -H "X-Tenant-ID: tenant_acme" \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "Jane",
    "lastName": "Smith",
    "email": "jane@example.com",
    "phone": "+1-555-0100",
    "status": "NEW",
    "source": "WEBSITE"
  }'
```

### 4. Create a Deal

```bash
curl -X POST http://localhost:8080/api/deals \
  -H "Authorization: Bearer <token>" \
  -H "X-Tenant-ID: tenant_acme" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Enterprise License Deal",
    "amount": 50000.00,
    "stage": "QUALIFIED",
    "probability": 60,
    "expectedCloseDate": "2024-06-30",
    "priority": "HIGH"
  }'
```

### 5. Move Deal Through Pipeline

```bash
curl -X PATCH "http://localhost:8080/api/deals/{dealId}/stage?stage=PROPOSAL" \
  -H "Authorization: Bearer <token>" \
  -H "X-Tenant-ID: tenant_acme"
```

### 6. Get Dashboard Analytics

```bash
curl http://localhost:8080/api/dashboard \
  -H "Authorization: Bearer <token>" \
  -H "X-Tenant-ID: tenant_acme"
```

## Design Decisions

| Decision | Rationale |
|----------|-----------|
| Schema-per-tenant | Strongest data isolation; compliance-friendly; easy per-tenant backup/restore |
| JWT with tenant claim | Stateless auth with built-in cross-tenant protection |
| Bucket4j for rate limiting | In-memory token bucket; no external dependency needed for MVP |
| Flyway | Versioned, repeatable migrations; supports multi-schema strategy |
| Async audit logging | Non-blocking; doesn't impact request latency |
| Optimistic locking | Prevents lost updates in concurrent environments |
| Redis caching | Reduces DB load; configurable TTL per entity type |

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `DB_HOST` | localhost | PostgreSQL host |
| `DB_PORT` | 5432 | PostgreSQL port |
| `DB_NAME` | crm_db | Database name |
| `DB_USERNAME` | postgres | Database user |
| `DB_PASSWORD` | postgres | Database password |
| `REDIS_HOST` | localhost | Redis host |
| `REDIS_PORT` | 6379 | Redis port |
| `JWT_SECRET` | (dev key) | Base64-encoded 256-bit signing key |
| `SERVER_PORT` | 8080 | Application port |
| `RATE_LIMIT_RPM` | 60 | Requests per minute per tenant |
| `RATE_LIMIT_RPH` | 1000 | Requests per hour per tenant |

## Future Enhancements

- [ ] WebSocket notifications for real-time deal updates
- [ ] Email integration (send/receive tracking)
- [ ] File attachments (S3/MinIO)
- [ ] CSV import/export for contacts
- [ ] Workflow automation engine
- [ ] Multi-currency support for international deals
- [ ] Elasticsearch for advanced full-text search
- [ ] Prometheus + Grafana monitoring dashboard
- [ ] Kubernetes deployment manifests (Helm charts)

## License

MIT
