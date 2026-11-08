# Student Care Test

> **IMPORTANT: ISOLATED EXPERIMENTAL REPOSITORY**  
> This project is a separate, experimental development testbed for the Student Care platform.  
> It is **NOT** connected to the production repository or the evaluation repository.  
> Do not configure remotes pointing to upstream production or evaluation codebases.

---

## 1. Overview

Student Care is a modern platform designed to connect educators, caregivers, and administrative staff for student attendance, health tracking, and school communication.

This monorepo contains:
- **`apps/web`**: Next.js 14 Web Application (App Router, React, Tailwind CSS, TypeScript).
- **`apps/mobile`**: Expo SDK 52 Mobile Application (React Native, TypeScript).
- **`services/api`**: Express Node.js Backend REST API (TypeScript, centralized error handling, `/health`).
- **`packages/shared-types`**: Shared domain models and API contracts across web, mobile, and backend.
- **`infra/`**: Docker Compose configuration for PostgreSQL and database initialization schemas.
- **`docs/`**: Requirements, architecture specifications, and setup instructions.

---

## 2. Technology Stack

| Layer | Technology | Version / Spec |
| :--- | :--- | :--- |
| **Monorepo** | pnpm Workspaces | pnpm 9.x |
| **Language** | TypeScript | 5.6.x (ES2022 / NodeNext) |
| **Web App** | Next.js | 14.2.x (React 18, Tailwind CSS) |
| **Mobile App** | Expo / React Native | Expo SDK 52 (React Native 0.76.x) |
| **Backend API**| Express.js | 4.21.x |
| **Database** | PostgreSQL | 16 (Local Docker container) |

---

## 3. Quick Start

### Prerequisites
- Node.js `v22.x` or `v20.x`
- `pnpm` (`v9.x`)
- Git

### Installation
```bash
# Clone or navigate into this isolated directory
cd Student_care_test

# Install all workspace dependencies
pnpm install
```

### Running Applications Independently

```bash
# 1. Run Backend REST API (http://localhost:4000)
pnpm run dev:api

# 2. Run Web Application (http://localhost:3000)
pnpm run dev:web

# 3. Run Mobile Application (Expo Dev Server)
pnpm run dev:mobile

# 4. Run Both Web & API concurrently
pnpm run dev
```

### Type Checking & Validation
```bash
# Verify TypeScript compilation across all apps and packages
pnpm run type-check
```

---

## 4. API Endpoints (MVP)

- `GET /health` &bull; Health and uptime inspection endpoint.
- `GET /api/v1/health` &bull; Versioned health endpoint.
- `GET /api/v1/users` &bull; List registered users.
- `GET /api/v1/schools` &bull; List configured schools and administrative metadata.

---

## 5. Documentation Links

- [MVP Scope & Requirements](docs/requirements/mvp-scope.md)
- [Architecture Overview](docs/architecture/overview.md)
- [Local Setup Guide](docs/setup/local-setup.md)

