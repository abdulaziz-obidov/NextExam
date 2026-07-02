# Changelog

## [Unreleased]

### Module 02: Subject, Level, Category Management
- Added `/admin/subjects` route for subject, level, and category management.
- Implemented admin subject create, edit, delete, list, active toggle, and selection UI.
- Implemented level create, edit, delete, and list UI scoped to the selected subject.
- Implemented category create, edit, delete, and list UI scoped to the selected subject with optional level assignment.
- Updated admin dashboard management links to use React Router links and Lucide icons.
- Verified root `npm run lint` passes.
- Verified root `npm run build` passes.

### Module 01: Foundation Cleanup
- Removed lint-blocking `any` usages from backend response helpers, auth cookie helper, error middleware, seed script, and frontend API interceptor.
- Removed unused backend auth repository import.
- Updated backend environment loading to resolve `backend/.env` reliably from root or backend workspace commands.
- Expanded `.env.example` with refresh token, cookie, rate limit, and frontend API variables.
- Documented local setup steps in `README.md`.
- Added frontend session utilities with safe stored user parsing and session clearing.
- Added role-based protected routes for admin and student pages.
- Removed duplicate localStorage auth checks from dashboard pages.
- Added frontend refresh-token response interceptor with automatic request retry.
- Centralized access token reads and writes in session utilities.
- Added domain validation schemas for admin subject, level, category, and test management.
- Updated admin CRUD routes to use Zod validation for params and request bodies.
- Standardized admin route success, validation error, and forbidden responses through response helpers.
- Verified root `npm run lint` passes.
- Verified root `npm run build` passes.

### Module 01: Project Initialization
- Created monorepo structure with frontend and backend workspaces.
- Initialized Vite + React + TypeScript frontend.
- Initialized Express + TypeScript backend.
- Configured Prisma with PostgreSQL.
- Set up development and build scripts.

### Module 02: Backend Foundation  
- Implemented logger utility.
- Added error handler middleware.
- Added async handler wrapper.
- Implemented rate limiter middleware.
- Added HTTP response helpers.

### Module 03: Prisma Database
- Created comprehensive Prisma schema with 15+ models.
- Set up role seeding (ADMIN, STUDENT).
- Applied migrations to PostgreSQL.
- Verified database connectivity.

### Module 04: Authentication
- Implemented JWT-based auth with access/refresh tokens.
- Added password hashing with bcryptjs.
- Created register, login, refresh, and logout endpoints.
- Added auth middleware for protected routes.
- Integrated frontend with JWT token storage and API interceptors.

### Module 05: Student Dashboard
- Created student dashboard page with real API data.
- Implemented test attempts display.
- Implemented bookmarks display.
- Added profile data fetching.

### Module 06: Admin Dashboard
- Created admin dashboard with system statistics.
- Implemented CRUD endpoints for subjects.
- Implemented CRUD endpoints for levels.
- Implemented CRUD endpoints for categories.
- Implemented CRUD endpoints for tests.
- Added role-based access control for admin routes.

### Architecture improvements
- Repository pattern for data access.
- Service layer for business logic.
- Zod validation for request schemas.
- TypeScript strict mode throughout.
