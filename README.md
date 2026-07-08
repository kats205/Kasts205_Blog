# PortfolioBlog

Portfolio & Blog cá nhân — **Next.js 16 (App Router)** + **ASP.NET Core 9** + **PostgreSQL**.

## Tech Stack

| Layer | Technology | Platform |
|---|---|---|
| Frontend | Next.js 16, TypeScript, pnpm | Vercel |
| Backend | ASP.NET Core 9 Web API | Railway / Render |
| Database | PostgreSQL (EF Core 9 + Npgsql) | Supabase (prod) / Local (dev) |

## Requirements

- [Node.js 20 LTS](https://nodejs.org/) or higher
- [pnpm](https://pnpm.io/) — `npm install -g pnpm`
- [.NET 9 SDK](https://dotnet.microsoft.com/download)
- PostgreSQL 16 (local dev) — Docker recommended:
  ```bash
  docker run --name portfolioblog-db \
    -e POSTGRES_PASSWORD=localpass \
    -e POSTGRES_DB=portfolioblog_dev \
    -p 5432:5432 -d postgres:16
  ```

## Quick Start

### 1. Backend

```bash
# Copy and fill in your local secrets
cp backend/PortfolioBlog.Api/appsettings.Development.example.json \
   backend/PortfolioBlog.Api/appsettings.Development.json

# Edit appsettings.Development.json:
# - Set your local PostgreSQL connection string
# - Set a strong JWT secret (min 32 chars)

# Run
dotnet run --project backend/PortfolioBlog.Api
# API available at http://localhost:5000
# Swagger UI at  http://localhost:5000/openapi
```

### 2. Frontend

```bash
cp frontend/.env.example frontend/.env.local
# Edit .env.local if your backend runs on a different port

cd frontend
pnpm install
pnpm dev
# App available at http://localhost:3000
```

### 3. Verify

Open `http://localhost:3000` — you should see **✅ Backend connected**.

## Project Structure

```
/
├── backend/
│   └── PortfolioBlog.Api/
│       ├── Controllers/        # PostsController, AuthController, TagsController
│       ├── Models/             # Post, Tag, DTOs
│       ├── Data/               # AppDbContext
│       └── Migrations/         # EF Core migrations
└── frontend/
    ├── app/                    # Next.js App Router pages
    ├── lib/
    │   └── api.ts              # Typed fetch wrapper for backend API
    └── .env.example            # Environment variable template
```

## Useful Commands

| Action | Command |
|---|---|
| Build backend | `dotnet build backend/PortfolioBlog.sln` |
| Run backend | `dotnet run --project backend/PortfolioBlog.Api` |
| Apply migrations | `dotnet ef database update` (from `backend/PortfolioBlog.Api/`) |
| Run frontend dev | `pnpm dev` (from `frontend/`) |
| Build frontend | `pnpm build` (from `frontend/`) |

## Deployment

- **Frontend** → Vercel (auto CI/CD from GitHub)
- **Backend** → Railway or Render (set env vars in dashboard)
- **Database** → Supabase (free tier ~500MB)

> ⚠️ Never commit `appsettings.Development.json` or `frontend/.env.local` — both are gitignored.