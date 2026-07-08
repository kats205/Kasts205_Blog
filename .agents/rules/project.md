# Project Rules

## Architecture
- `backend/` owns all API routes, business logic, data access (EF Core), and auth.
- `frontend/` is a Next.js App Router app that consumes the backend API via HTTP/REST.
- Keep API route paths and frontend fetch calls in sync at all times.
- Prefer existing controller/model/service folders over creating new top-level areas.
- Blog content is stored in PostgreSQL (Supabase) — no local file storage for content.

## Runtime Contracts
- Backend API base URL: `http://localhost:5000/api` (local dev) / `https://api.<domain>.vn` (production).
- Frontend dev server: `http://localhost:3000` (Next.js default).
- CORS must allow the Next.js origin in `backend/Program.cs`.
- HTTPS redirection is intentionally disabled locally to avoid CORS redirect issues.

## Auth
- Only 1 admin account. No user registration system needed.
- `POST`/`PUT`/`DELETE` endpoints require a valid JWT Bearer token.
- `GET` endpoints (reading posts, tags) are fully public — no token required.
- JWT secret must live in environment variables only; never hardcoded or committed.

## Data Layer
- EF Core migrations live in `backend/Migrations/`.
- Update migrations whenever a persisted model (`Post`, `Tag`) changes.
- Connection string comes from environment variables / `appsettings.Development.json` (gitignored).
- Supabase is the Postgres host; EF Core treats it as standard Postgres via Npgsql.

## Content Model
- Core entities: `Post` (title, slug, content, tags, publishedAt, isDraft) and `Tag` (name, slug).
- Slugs must be unique and URL-safe.

## SEO & Rendering
- Blog listing and post detail pages use SSG + ISR (`generateStaticParams` + `revalidate`) in Next.js.
- Avoid client-side-only rendering for public content pages — SEO depends on it.
