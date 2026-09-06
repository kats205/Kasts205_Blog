# Project Rules

This file owns app architecture and runtime contracts. Use `AGENTS.md` for tool routing and `.agents/rules/quality.md` for verification.

## Architecture
- Frontend: Next.js 16 App Router, React 19, TypeScript, next-intl and GSAP; use pnpm.
- Backend: ASP.NET Core 9 controllers, EF Core 9 + Npgsql, PostgreSQL hosted on Supabase.
- Use `frontend/package.json` and `backend/PortfolioBlog.Api/PortfolioBlog.Api.csproj` for exact versions.
- Backend owns business logic, auth and persistence. Reuse existing controllers, DTOs, models and helpers; keep frontend request/response contracts aligned.
- Database content is authoritative. Existing frontend demo/fallback content is not proof of a working API connection.

## Runtime and Auth
- Local frontend: `http://localhost:3000`; backend: `http://localhost:5000`.
- Use `apiFetch` from `frontend/lib/api.ts` for backend calls. `NEXT_PUBLIC_API_URL` is the origin (local default `http://localhost:5000`), without `/api`; pass endpoints such as `/api/posts`.
- Configure CORS in `backend/PortfolioBlog.Api/Program.cs`: explicit origins with credentials; production origins come from `AllowedOrigins`.
- Single admin, no registration. Login sets the JWT `token` cookie (HttpOnly) and readable `csrf_token`; the browser client includes credentials.
- Content GETs are public. Content writes and auth `me`/logout require authorization; login is public.
- CSRF middleware checks POST/PUT/DELETE except login, comparing `X-CSRF-Token` with the cookie. Keep middleware and client coverage aligned when adding methods.
- Never commit real secrets; keep production secrets in environment configuration. Never reuse the existing development JWT fallback in production.

## Data
- Models, DTOs, DbContext and migrations live under `backend/PortfolioBlog.Api/`; migrations belong in `Migrations/`.
- Entities include posts, tags, projects, skills, experience, certifications and admin. Inspect actual models/DTOs before changing fields; post publication uses `IsPublished`.
- Preserve unique, URL-safe slugs and existing relationships. Add migrations for persisted schema changes.
- Connection configuration uses `ConnectionStrings:DefaultConnection`; keep real values in environment variables or ignored local settings.

## Frontend
- Routes use `app/[locale]/`; routing is defined in `i18n/routing.ts`. Keep VI/EN labels in `messages/vi.json` and `messages/en.json` aligned.
- Reuse locale-aware navigation from `i18n/routing.ts` and existing animation components.
- Reuse existing dependencies; do not add frontend libraries without explicit user authorization.
- Use active CSS custom properties in `app/globals.css`; define new colors as tokens. Consult root `DESIGN.md` and preserve current design unless the task changes it.
- Preserve each route's rendering/cache strategy unless explicitly changing it; blog listing currently uses `force-dynamic`. Do not assume all public pages use SSG/ISR.
- Keep public content and metadata accessible to server rendering. Admin and project detail pages are not implemented yet.
