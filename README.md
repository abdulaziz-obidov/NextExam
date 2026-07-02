# NextExam

NextExam is a production-oriented online English examination platform built with React, TypeScript, Vite, Tailwind CSS, Node.js, Express, Prisma, and PostgreSQL.

## Current status
- Backend foundation is implemented.
- Prisma database and initial seed roles are configured.
- Auth routes and dashboard routes are scaffolded.
- Frontend auth flow is wired to use JWT-based access tokens.

## Next milestones
1. Harden authentication with validation and consistent response shapes.
2. Finish student and admin dashboard data flows.
3. Implement subject, level, category, test, and question modules.
4. Add quiz engine and result review experience.

## Run locally

1. Install dependencies:

```bash
npm install
```

2. Create backend environment file:

```bash
cp .env.example backend/.env
```

3. Start PostgreSQL:

```bash
docker compose up -d
```

4. Run Prisma migration and seed roles:

```bash
npm run prisma:migrate --workspace backend
npm run prisma:generate --workspace backend
npm exec --workspace backend tsx src/scripts/seed.ts
```

5. Start frontend and backend together:

```bash
npm run dev
```

Frontend runs on `http://localhost:5173`.
Backend runs on `http://localhost:4000`.
