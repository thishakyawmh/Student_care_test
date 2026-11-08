# Architecture Overview

```mermaid
graph TD
    subgraph Clients
        Web["Web Client (Next.js 14)<br/>Port 3000"]
        Mobile["Mobile App (Expo SDK 52)<br/>React Native"]
    end

    subgraph Core["Shared Domain Layer"]
        Types["@student-care/shared-types<br/>(TypeScript)"]
    end

    subgraph Backend["API Tier"]
        API["Express REST API<br/>Port 4000"]
    end

    subgraph Persistence["Data Tier"]
        DB[("PostgreSQL 16<br/>Docker / Local")]
    end

    Web -->|Types| Types
    Mobile -->|Types| Types
    API -->|Types| Types

    Web -->|REST / HTTP| API
    Mobile -->|REST / HTTP| API
    API -->|pg Client / Pool| DB
```

## System Components

1. **Client Tier**:
   - `apps/web`: Next.js 14 with React Server Components and Client Components where interactive. Built with Tailwind CSS for rapid responsive layout development.
   - `apps/mobile`: Expo SDK 52, supporting both iOS and Android natively through React Native.
2. **Contracts & Domain Tier**:
   - `packages/shared-types`: Canonical TypeScript interfaces for data transfer objects, entity definitions, and API status wrappers. Eliminates drift between API endpoints and client code.
3. **Backend Service Tier**:
   - `services/api`: Express.js service providing REST endpoints, middleware for logging, authentication headers, error standardization, and database interactions.
4. **Data Tier**:
   - Local PostgreSQL container initialized via Docker Compose.

