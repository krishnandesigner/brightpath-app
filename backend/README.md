# BrightPath Full-Stack Backend (Node.js + Relational DB + PostgreSQL Schema)

This backend powers the centralized, database-driven **BrightPath** platform with zero external npm dependencies (uses Node.js 22 built-ins: `node:http`, `node:crypto`, and `node:sqlite`).

## Architecture
- **Frontend:** React + TypeScript + Vite + Tailwind CSS PWA
- **Backend API:** `backend/server.mjs` (REST APIs on `http://localhost:4000`, NestJS-ready structure)
- **Database:**
  - **Local (active now):** `backend/data/brightpath.db` (`node:sqlite`, `WAL` mode, `PRAGMA foreign_keys = ON`) mirroring the full 26-table relational schema.
  - **Production (AWS RDS later):** `backend/postgres-schema.sql` (normalized PostgreSQL schema with FKs, checks, and indexes).
- **Auth & Security:** `scrypt` per-user salted password hashing, `timingSafeEqual`, HS256 JWT (`JWT_SECRET` or persisted `backend/data/.jwt_secret`), SHA-256-hashed one-time invitation/password-reset tokens, strict backend RBAC (`super_admin`, `admin`, `teacher`, `parent`, `student`), and audit logs.

## Running Locally
Start the backend API server:
```bash
node backend/server.mjs
```
Vite (`5173` dev & `4173` preview) automatically proxies `/api/*` requests to `http://localhost:4000` (while keeping live `/api/tts` handled by Vite's TTS plugin).

### Default Seeded Super Admin
- **Email:** `admin@brightpath.local` (override via `ADMIN_EMAIL`)
- **Password:** `Admin@123` (override via `ADMIN_PASSWORD`)

> No demo student accounts are seeded into the database. Public registration is **disabled by default** (`app_settings.public_registration_enabled = 'false'`). Enable it anytime from **Admin Dashboard → Overview**.

## REST API Routes

### Public & Auth
- `GET /api/health` — API health check
- `GET /api/settings/public` — Returns `{ publicRegistrationEnabled, classes }`
- `POST /api/auth/login` — Email/password login (blocks `pending`, `rejected`, `inactive`, and un-set password accounts)
- `POST /api/auth/register` — Public registration request (only when enabled; always enters `pending` status)
- `POST /api/auth/setup-password` — Complete invite/reset token (`/?setup=<token>`)
- `GET /api/auth/me` / `GET /api/dashboard/me` — Authenticated user profile, progress, quiz history, notes & mastery

### Student, Parent & Challenges
- `GET /api/students` — Lists all **approved & active** students from the central DB for Challenges
- `PATCH /api/profiles/me` — Update own avatar / class level
- `POST /api/progress/chapters/complete` — Mark chapter completed & award XP
- `POST /api/results` — Record quiz / exam / challenge result (students can only write to their own records)
- `POST /api/notes` / `DELETE /api/notes/:id` — Manage personal study notes
- `GET /api/notifications` / `PATCH /api/notifications/:id/read` — Read/acknowledge notifications
- `GET /api/parent/students` — View linked student dashboards (`parent`, `admin`, `super_admin`)
- `GET /api/academic/catalog` — Full academic catalog from the central DB

### Admin & Teacher Management
- `GET /api/admin/overview` — Dashboard counts & public registration state
- `GET /api/admin/users` / `POST /api/admin/users` / `PATCH /api/admin/users/:id` — Full user CRUD + invite link generation
- `POST /api/admin/users/:id/reset-access` — Generate new password reset/setup link
- `POST /api/admin/parent-links` — Link parent ↔ student
- `GET /api/admin/registrations` / `POST /api/admin/registrations/:id/review` — View queue & Approve/Reject with notifications
- `PATCH /api/admin/settings` — Toggle `publicRegistrationEnabled`
- `GET /api/admin/audit-logs` — Security & admin activity logs
- `POST|PATCH|DELETE /api/admin/academic/:entity(/:id)` — CRUD for `academic_years`, `classes`, `subjects`, `textbooks`, `textbook_editions`, `chapters`, `topics`, `lessons`, `learning_resources`, `quizzes`, `quiz_questions`, `exams`, `exam_questions`

## Deploying to Production (AWS / Netlify)
Set `VITE_API_BASE_URL=https://api.your-domain.com` in your frontend environment, provision AWS RDS PostgreSQL using `backend/postgres-schema.sql`, and run the backend with `JWT_SECRET`, `APP_URL`, `CORS_ORIGIN`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD`.
