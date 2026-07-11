# Kasts205 Blog — Agent Guide

## Project Snapshot
- **Frontend:** Next.js (App Router) + TypeScript — SSG/ISR, deployed on Vercel.
- **Backend:** ASP.NET Core 8 Web API — CRUD, JWT Auth (single admin), deployed on Railway/Render.
- **Database:** PostgreSQL hosted on Supabase, accessed via EF Core 8 + Npgsql.
- **Auth:** Single-admin JWT — only `POST`/`PUT`/`DELETE` endpoints require auth; all `GET` endpoints are public.
- **Design:** Dark-mode-first, Apple-inspired tokens (DESIGN.md), GSAP animations.
- **i18n:** `next-intl` — bilingual VI (default) / EN, scope: UI labels + content.

## Project Structure
```
/frontend               ← Next.js app (App Router)
  /app
    /[locale]           ← next-intl locale routing
      /blog             ← blog list + [slug]
      /projects         ← projects list + [slug]
      /admin            ← protected dashboard
        /posts          ← list, /new, /[id]
        /projects       ← list, /new, /[id]
        /skills
        /experience
        /certifications
        /login
  /components           ← GlobalNav, Footer, shared UI
  /lib                  ← api.ts, gsap.ts
  /i18n
    /messages           ← vi.json, en.json
/backend
  /Controllers          ← PostsController, ProjectsController, AuthController, etc.
  /Models               ← Post, Tag, Project, Skill, Experience, Certification, Admin
  /Data                 ← AppDbContext
  /Migrations           ← EF Core migrations
  /DTOs                 ← Request/Response DTOs
```

## Core Commands
- Build backend:         `dotnet build backend/PortfolioBlog.Api/PortfolioBlog.Api.csproj`
- Run backend:           `dotnet run --project backend/PortfolioBlog.Api/PortfolioBlog.Api.csproj`
- Apply migrations:      `dotnet ef database update` (run from `backend/PortfolioBlog.Api/`)
- Run frontend dev:      `pnpm dev` from `frontend/`
- Build frontend prod:   `pnpm build` from `frontend/`
- Install frontend pkg:  `pnpm add <pkg>` from `frontend/`

## Verification & Pre-Flight Checks (Context-Aware)
*Run only the checks relevant to the files/layers you modified — **do not blindly run all commands on every small change**:*
- **Frontend TypeScript check** (when modifying `.ts` / `.tsx` files or types):  
  `pnpm tsc --noEmit` (from `frontend/`)
- **Frontend Linter check** (when adding/modifying components, imports, or code style):  
  `pnpm lint` (from `frontend/`)
- **Frontend Production Build** (when modifying layout, routing config, `next-intl`, or global CSS):  
  `pnpm build` (from `frontend/`)
- **Backend Build & Validation** (when modifying `.cs` files, Controllers, DTOs, or EF Models):  
  `dotnet build backend/PortfolioBlog.Api/PortfolioBlog.Api.csproj`
- **Git Security & Ignore check** (before committing or when adding new config files):  
  `git status -s` *(ensure no `.env`, `appsettings.*.json`, or real secrets appear untracked)*


## Approved Libraries
- `next-intl` — i18n (VI/EN bilingual, explicitly approved)
- `gsap` — animations (ScrollTrigger, SplitText)
- Markdown editor: TBD (approve per session if needed)

## Operating Rules
- Read `.agents/rules/project.md` before changing app behavior.
- Read `.agents/rules/quality.md` before claiming work is done.
- Never commit `.env`, `appsettings.json` with real secrets, or connection strings.
- Keep backend API routes and frontend fetch calls in sync.
- Do not introduce new frontend libraries unless explicitly requested.
- Use CSS custom properties from DESIGN.md tokens — never inline hex.
- Admin routes pattern: list at `/admin/[entity]`, create at `/new`, edit at `/[id]`.
- Use Context7 for current docs when working with library/framework/API/CLI syntax.

## Security Model
- **Auth mechanism:** Single-admin JWT — admin logs in via `POST /api/auth/login` (AuthController) to receive a token, attached in header `Authorization: Bearer <token>` for write requests.
- **HTTP Method Permissions:**
  - `GET` — public, auth not required (read posts, tags, projects, etc.)
  - `POST` / `PUT` / `DELETE` — protected via `[Authorize]`
- **Secret management:** PostgreSQL connection string and JWT secret key are stored in environment variables and never committed to Git. The `.gitignore` file must cover `appsettings.Development.json`, `.env`, and `.env.local` from the first commit — since the repo is public on GitHub, leaked history cannot be undone.
- **CORS:** Frontend and backend are deployed on separate domains → configure CORS whitelist origin (Vercel URL + `localhost:3000` for dev). Do not use `AllowAnyOrigin()` in production.

## Useful Workflows
- Bug fix:        `.agents/workflows/fix-bug.md`
- New feature:    `.agents/workflows/plan-feature.md`
- Prompt tuning:  `.agents/workflows/enhance-prompt.md`
