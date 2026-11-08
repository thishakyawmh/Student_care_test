# Local Development Setup Guide

Follow this guide to get the Student Care Test environment running locally.

## 1. Prerequisites

- **Node.js**: `v20.x` or `v22.x` (LTS)
- **pnpm**: `v9.x` (`corepack enable pnpm` or `npm install -g pnpm@9`)
- **Docker & Docker Compose** (optional, for local PostgreSQL)

## 2. Environment Variables

Create local environment files from provided `.env.example` templates:

```powershell
# Monorepo root
Copy-Item .env.example .env

# API Service
Copy-Item services/api/.env.example services/api/.env

# Web Application
Copy-Item apps/web/.env.example apps/web/.env.local
```

## 3. Install Dependencies

Install all dependencies across the monorepo:

```bash
pnpm install
```

## 4. Starting Database (Optional)

If running PostgreSQL locally with Docker:

```bash
docker compose -f infra/docker/docker-compose.yml up -d
```

## 5. Running the Apps

### Run Backend API (Port 4000)
```bash
pnpm run dev:api
```
Check health: [http://localhost:4000/health](http://localhost:4000/health)

### Run Web Application (Port 3000)
```bash
pnpm run dev:web
```
Open browser at: [http://localhost:3000](http://localhost:3000)

### Run Mobile Application
```bash
pnpm run dev:mobile
```
Press `w` in terminal for web preview, `a` for Android emulator, or scan the QR code with Expo Go on a mobile device.

## 6. Type-Checking

Run static type checking across all workspaces:
```bash
pnpm run type-check
```

