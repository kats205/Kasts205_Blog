<div align="center">

# PORTFOLIO & PERSONAL BLOG

**A modern full-stack platform for technical writing and showcasing personal software engineering projects.**<br />
Built for speed, editorial readability, and enterprise-grade reliability.

<br />

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-0D1117?style=for-the-badge&logo=next.js&logoColor=white" alt="Next.js" />
  <img src="https://img.shields.io/badge/ASP.NET%20Core-0D1117?style=for-the-badge&logo=dotnet&logoColor=512BD4" alt="ASP.NET Core" />
  <img src="https://img.shields.io/badge/PostgreSQL-0D1117?style=for-the-badge&logo=postgresql&logoColor=336791" alt="PostgreSQL" />
</p>

---

</div>

<br />

<div align="center">

## INTRODUCTION

Designed with a focus on **minimalism, clean typography, and reading experience**, this platform combines the static generation and server-side rendering performance of **Next.js (App Router)** with the robust, high-performance API architecture of **ASP.NET Core 9**.

</div>

<br />

<div align="center">

## TECH STACK ARCHITECTURE

| Layer | Primary Technologies | Deployment Platform |
| :---: | :---: | :---: |
| **Frontend** | Next.js 16, TypeScript, Vanilla CSS | **Vercel** |
| **Backend API** | ASP.NET Core 9 Web API, Entity Framework Core 9 | **Railway / Render** |
| **Database** | PostgreSQL 16 | **Supabase** |

</div>

<br />

## PREREQUISITES

Ensure you have the following installed on your local development environment before proceeding:

- [Node.js 20 LTS](https://nodejs.org/) or later
- [pnpm package manager](https://pnpm.io/) (`npm install -g pnpm`)
- [.NET 9 SDK](https://dotnet.microsoft.com/download/dotnet/9.0)
- PostgreSQL 16 local instance or a Docker container:
  ```bash
  docker run --name portfolioblog-db \
    -e POSTGRES_PASSWORD=localpass \
    -e POSTGRES_DB=portfolioblog_dev \
    -p 5432:5432 -d postgres:16-alpine
  ```

---

## INSTALLATION & SETUP GUIDE

### 1. Backend Configuration (`ASP.NET Core API`)

1. Navigate to the backend API directory:
   ```bash
   cd backend/PortfolioBlog.Api
   ```

2. Copy the example configuration file to create your local development settings:
   ```bash
   cp appsettings.Development.example.json appsettings.Development.json
   ```

3. Open `appsettings.Development.json` and verify your PostgreSQL connection string matches your local database credentials.

4. Restore .NET packages and run database migrations (when available):
   ```bash
   dotnet restore
   ```

---

### 2. Frontend Configuration (`Next.js`)

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Copy the example environment variables file:
   ```bash
   cp .env.example .env.local
   ```

3. Install frontend dependencies using pnpm:
   ```bash
   pnpm install
   ```

---

## LOCAL DEVELOPMENT QUICKSTART

### 1. Start the Backend API Server
```bash
cd backend/PortfolioBlog.Api
dotnet run
```
> The API server will listen at **`http://localhost:5000`**

### 2. Start the Frontend Development Server
```bash
cd frontend
pnpm dev
```
> Open your browser at **`http://localhost:3000`** to view the application.

<br />

---

<div align="center">

**PortfolioBlog** &bull; Crafted for speed, clarity, and developer experience.

</div>