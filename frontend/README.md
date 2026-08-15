# Multi-Tenant SaaS CRM - Frontend

A modern, production-grade React frontend for the Multi-Tenant SaaS CRM platform. Built following the **n1ab-suite-frontend** architecture methodology with Redux Toolkit, data provider factory pattern, and module-based organization.

## Architecture

```
src/
├── index.tsx                     # Entry point (React 18 createRoot + Redux Provider)
├── App.tsx                       # Routing, theme, layout composition
├── theme.ts                      # MUI custom theme (brand colors, typography, components)
└── apps/
    ├── api/                      # Data Provider Layer (Factory Pattern)
    │   ├── dataProviderFactory.ts    # APP vs MOCK provider switch
    │   ├── authAPI/                  # Auth endpoints + mock
    │   ├── contactsAPI/              # Contacts CRUD + mock
    │   ├── companiesAPI/             # Companies CRUD + mock
    │   ├── dealsAPI/                 # Deals pipeline + mock
    │   ├── activitiesAPI/            # Activities + mock
    │   ├── dashboardAPI/             # Analytics + mock
    │   └── usersAPI/                 # User management + mock
    ├── modules/                  # Feature Modules
    │   ├── auth/                     # Login, Register, ProtectedRoute
    │   ├── dashboard/                # KPIs, Charts, Activity Feed
    │   ├── contacts/                 # List, Detail, Create/Edit
    │   ├── companies/                # List, Detail, Create/Edit
    │   ├── deals/                    # Kanban, List, Create/Edit
    │   ├── activities/               # Timeline, Task Management
    │   └── settings/                 # Workspace, Team, Security
    └── shared/                   # Shared Infrastructure
        ├── components/               # Layout, Sidebar, Header, Toast
        ├── slices/                   # Redux Toolkit slices (8 total)
        ├── store/                    # Store config + typed hooks
        ├── types/                    # TypeScript interfaces/enums
        ├── utils/                    # REST client (axios), URL builders
        ├── services/                 # Token management
        ├── env/                      # Environment config
        └── i18n/                     # Internationalization (i18next)
```

## Tech Stack

| Category | Technology |
|----------|-----------|
| Language | TypeScript 5.5 |
| Framework | React 18.3 |
| State Management | Redux Toolkit 2.2 + React Redux 9.1 |
| UI Components | MUI 5.15 (Material UI) |
| Data Grid | MUI X Data Grid 7.6 |
| Charts | Chart.js 4.4 + react-chartjs-2 |
| Routing | React Router DOM 6.23 |
| HTTP Client | Axios 1.7 (with interceptors) |
| i18n | i18next + react-i18next |
| Build | Webpack 5.92 (multi-env configs) |
| Testing | Jest 29 + Testing Library |
| Linting | ESLint 8 + Prettier 3 |
| Date Handling | Day.js |

## Key Methodology (from n1ab-suite-frontend)

1. **Data Provider Factory** - API calls abstracted behind a factory that returns real or mock implementations (toggle via `CLIENT_MOCK_DATA` env var)
2. **Redux Toolkit with Dependency Injection** - `createAsyncThunk` with `extraArgument` injects the data provider, enabling testable, decoupled async logic
3. **Module-based Architecture** - Each feature is self-contained with its own components, following the module pattern from n1ab-suite
4. **Shared Slices** - Global state (auth, notifications, etc.) reused across modules
5. **Multi-environment Build** - Separate webpack configs for dev/staging/production/analyze
6. **TypeScript Strict** - Full type safety with interfaces for all API contracts

## Getting Started

```bash
# Install dependencies
npm install

# Development (with API proxy to backend at :8080)
npm start

# Development with mock data (no backend needed)
CLIENT_MOCK_DATA=true npm start

# Production build
npm run build:prod

# Run tests
npm test

# Lint
npm run lint
```

## Modern SaaS Requirements Checklist

- [x] Multi-tenant architecture (tenant context in header, JWT claims)
- [x] Authentication (JWT login + refresh tokens + tenant-scoped)
- [x] Self-service tenant onboarding (multi-step registration wizard)
- [x] Role-Based Access Control (ADMIN, MANAGER, SALES_REP, VIEWER)
- [x] Protected routes with role guards
- [x] Dashboard with real-time KPIs and analytics
- [x] Pipeline management (Kanban drag-and-drop + list view)
- [x] Full CRUD for all entities (contacts, companies, deals, activities)
- [x] Server-side pagination, search, and filtering
- [x] Activity logging and task management
- [x] Team management (invite/edit/remove users)
- [x] Workspace settings (timezone, currency, date format)
- [x] Security settings (password change, 2FA toggle, session management)
- [x] Responsive design (mobile sidebar, adaptive grid)
- [x] Global notification/toast system
- [x] Data export readiness (structured API layer)
- [x] Internationalization support (i18next)
- [x] Custom theming (MUI theme with brand colors)
- [x] Mock data mode for development without backend
- [x] Bundle optimization (code splitting, vendor chunks, tree shaking)
