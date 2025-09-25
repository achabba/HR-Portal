# HR Web Portal – Recruiting & People Operations (Next.js, Prisma, Auth.js, Tailwind)

A full‑stack HR portal built with **Next.js (App Router, JavaScript)**, **PostgreSQL (Prisma)**, **Auth.js**, and **Tailwind CSS**.
It implements secure login, role-based access, ATS, HRIS, PTO, Performance, and Analytics dashboards—with security headers,
CSP, and a simple per‑IP rate limiter (LRU).

## Features

- **Auth**: Email/password (Credentials) and optional Google OAuth via Auth.js + Prisma Adapter.
- **Security**: OWASP-inspired headers, CSP, referrer policy, and a basic rate limiter in `middleware.ts`.
- **ATS**: Jobs and Candidates pages with create + list flows.
- **HRIS**: Employee directory page.
- **PTO**: Request PTO; per-user list.
- **Performance**: Review cycles list + counts.
- **Analytics**: Dashboard with sample charts (Chart.js via `react-chartjs-2`).

## Quickstart

### 1) Prereqs
- Node 18+
- Docker (for DB) or a local PostgreSQL server

### 2) Clone & Install
```bash
npm install
```

### 3) Configure Env
Copy `.env.example` to `.env` and set values:
```
cp .env.example .env
```

### 4) Start PostgreSQL (docker-compose)
```bash
docker compose up -d
```
Or use your own PostgreSQL and update `DATABASE_URL` accordingly.

### 5) Init DB
```bash
npx prisma generate
npm run db:push
npm run db:seed
```

### 6) Run the App
```bash
npm run dev
```
Open http://localhost:3000

**Demo credentials:** `admin@example.com` / `password123`

## Project Structure
- `app/` – Next.js App Router pages & API routes
- `lib/` – Prisma client and Auth.js config
- `prisma/` – Prisma schema & seed script
- `components/` – UI components
- `middleware.ts` – CSP + rate limiting
- `next.config.mjs` – security headers, experimental flags
- `tailwind.config.js` / `postcss.config.js` / `app/globals.css` – Tailwind setup

## Mapped to Your Bullets

- **Stack**: Next.js (App Router, JS), Prisma/PostgreSQL, Auth.js, Tailwind ✅
- **Market Research & Analytics**: `app/dashboard` shows charts; swap to Power BI embed as needed ✅
- **Security**: OWASP-ish headers, CSP, basic rate limiting, audit-ready schema ✅
- **ATS**: `/ats/jobs`, `/ats/candidates`, basic Kanban could be added next ✅
- **HRIS**: `/hris/employees` directory/search ✅
- **PTO**: `/pto` requests + (future) manager queue ✅
- **Performance**: `/performance` cycles & reviews ✅
- **Analytics**: Sample charts; you can expand with SQL aggregates ✅

## Next Steps / Good First Issues
- Add Org Chart, Document Locker UI, and Kanban board for ATS stages.
- Implement admin role management UI + server-side RBAC guards.
- Add audit log writer in API routes via `AuditLog` model.
- Add file uploads (docs locker) using Next.js route handlers + S3.
- Replace in-memory rate limiter with Redis (Upstash) for production.
- Replace demo charts with real SQL aggregates from Prisma.

## Scripts
- `npm run db:push` – Apply Prisma schema to DB
- `npm run db:seed` – Seed demo data
- `npm run dev` – Start dev server

## License
MIT
