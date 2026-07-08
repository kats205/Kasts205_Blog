# Kasts205 Blog — Agent Guide

## Project Snapshot
- **Frontend:** Next.js (App Router) — SSG/ISR, deployed on Vercel.
- **Backend:** ASP.NET Core 8 Web API — CRUD, JWT Auth (single admin), deployed on Railway/Render.
- **Database:** PostgreSQL hosted on Supabase, accessed via EF Core 8 + Npgsql.
- **Auth:** Single-admin JWT — only `POST`/`PUT`/`DELETE` endpoints require auth; all `GET` endpoints are public.

## Project Structure (planned)
```
/frontend        ← Next.js app (App Router)
/backend         ← ASP.NET Core Web API
  /Controllers   ← PostsController, AuthController, TagsController
  /Models        ← Post, Tag
  /Data          ← AppDbContext
  /Migrations    ← EF Core migrations
```

## Core Commands
- Build backend:         `dotnet build backend/backend.sln`
- Run backend:           `dotnet run --project backend/backend.csproj`
- Apply migrations:      run `dotnet ef database update` from `backend/`
- Run frontend dev:      `npm run dev` from `frontend/`
- Build frontend prod:   `npm run build` from `frontend/`

## Operating Rules
- Read `.agents/rules/project.md` before changing app behavior.
- Read `.agents/rules/quality.md` before claiming work is done.
- Never commit `.env`, `appsettings.json` with real secrets, or connection strings.
- Keep backend API routes and frontend fetch calls in sync.
- Do not introduce new frontend libraries unless explicitly requested.
- Use Context7 for current docs when working with library/framework/API/CLI syntax.

## Useful Workflows
- Bug fix:        `.agents/workflows/fix-bug.md`
- New feature:    `.agents/workflows/plan-feature.md`
- Prompt tuning:  `.agents/workflows/enhance-prompt.md`
