# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Car Build Tracker is a full-stack app for managing car modifications and part installation tracking. Java Spring Boot 4.0.1 backend (Java 25) with a React 19 + TypeScript frontend.

## Development Commands

### Backend (run from project root)
```bash
./gradlew build          # Build the backend
./gradlew test           # Run all tests
./gradlew bootRun        # Start backend server (localhost:8080)
```

### Frontend (run from /frontend)
```bash
npm install              # Install dependencies
npm run dev              # Dev server (localhost:3000, proxies /api to :8080)
npm run build            # Production build
npm run lint             # ESLint
```

### Full dev setup
1. PostgreSQL must be running on localhost:5432 (database: `carbuildtracker`)
2. `./gradlew bootRun` from root
3. `cd frontend && npm run dev`

## Architecture

### Backend (Spring Boot)
Standard layered architecture under `src/main/java/com/carbuildtracker/`:
- **controller/** — REST endpoints (Auth, Vehicle, Part, Build, Cost, Archive)
- **service/** — Business logic layer
- **repository/** — Spring Data JPA repositories
- **entity/** — JPA entities: User → Vehicle → Part, BuildPost → BuildImage
- **dto/** — Request/response DTOs
- **security/** — JWT authentication filter and utility (JJWT 0.12.3)
- **config/** — SecurityConfig (JWT + Spring Security), S3Config (AWS SDK)
- **exception/** — GlobalExceptionHandler, ResourceNotFoundException

Authentication: Stateless JWT. Public endpoints: `/api/auth/**`, `/api/archive/**`. Everything else requires a valid token.

### Frontend (React + Vite)
Located in `frontend/src/`:
- **api/** — HTTP client modules mirroring backend controllers; `client.ts` is the base with JWT token handling
- **pages/** — Route components (Garage, VehicleDetail, Costs, MyBuilds, CreateBuild, Archive, Login, Register)
- **components/** — Reusable UI (Navbar, Modal, AddVehicleModal, AddPartModal, BuildCard, ImageUpload, etc.)
- **context/AuthContext.tsx** — Global auth state via React Context (`useAuth` hook)
- **types/** — TypeScript interfaces

Routing: React Router DOM 7. Protected routes use a `ProtectedRoute` wrapper that redirects to `/login`. Path alias `@/*` maps to `src/*`.

### Key Entity Relationships
- User has many Vehicles
- Vehicle has many Parts (each with PartCategory enum and InstallationStatus enum: OWNED/ORDERED/INSTALLED)
- BuildPost has many BuildImages (S3 URLs)

### External Services
- **PostgreSQL** — Primary database (Hibernate with `ddl-auto=update`)
- **AWS S3** — Image storage for build posts (configured via env vars: `S3_BUCKET_NAME`, `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`)