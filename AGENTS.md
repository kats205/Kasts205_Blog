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

## Security Model
- **Auth mechanism:** Single-admin JWT — admin đăng nhập qua `POST /api/auth/login` (AuthController) để nhận token, gửi kèm trong header `Authorization: Bearer <token>` cho các request cần quyền ghi.
- **Phân quyền theo HTTP method:**
  - `GET` — public, không cần auth (đọc bài viết, tags, projects, v.v.)
  - `POST` / `PUT` / `DELETE` — bảo vệ bằng `[Authorize]`
- **Secret management:** Connection string PostgreSQL và JWT secret key lưu trong biến môi trường, không commit vào Git. File `.gitignore` phải cover `appsettings.Development.json`, `.env`, `.env.local` ngay từ commit đầu tiên — repo là public trên GitHub nên rò rỉ secret trong history là không thể khôi phục.
- **CORS:** Frontend và backend deploy tách domain → phải cấu hình CORS whitelist origin (Vercel URL + `localhost:3000` cho dev). Không dùng `AllowAnyOrigin()` trên production.

## Useful Workflows
- Bug fix:        `.agents/workflows/fix-bug.md`
- New feature:    `.agents/workflows/plan-feature.md`
- Prompt tuning:  `.agents/workflows/enhance-prompt.md`
