---
description: Diagnose and fix bugs by selecting the right skill for each failure type.
---

# Fix Bug Workflow

## Prerequisites
- A bug report, failing command, stack trace, browser error, incorrect behavior, or build failure.
- Read `.agents/rules/project.md` and `.agents/rules/quality.md` before changing code.

---

## Default Pipeline

1. Preserve the evidence: exact error text, repro steps, screenshots, request/response payloads, or failing command.
2. Classify the situation using the table below.
3. Read the mapped skill file(s) under `.agents/skills/<skill>/SKILL.md`.
4. Reproduce the failure before editing when practical.
5. Fix the root cause with the smallest scoped change.
6. Add or update a regression guard when the bug is behavioral.
7. Run the verification checks listed in `.agents/rules/quality.md`.
8. Report root cause, files changed, checks run, and any checks not run.

---

## Situation Matrix

| Situation | Use Skill(s) | Focus |
|---|---|---|
| Bug report is vague or behavior is surprising | `debugging-and-error-recovery` | Clarify expected vs actual behavior, gather evidence, avoid guessing. |
| Backend build fails | `debugging-and-error-recovery` | Read first compiler error, check controller/model/service, run `dotnet build`. |
| Frontend build fails | `debugging-and-error-recovery` | Read first TypeScript/lint error, run `npm run build`, check affected page. |
| API contract mismatch (backend route vs frontend fetch) | `debugging-and-error-recovery`, `api-and-interface-design` | Compare backend route, model shape, and Next.js fetch call exactly. |
| JWT auth bug (401, token rejected, missing auth) | `debugging-and-error-recovery`, `security-and-hardening` | Check token creation, middleware setup, and which endpoints require `[Authorize]`. |
| EF Core or Supabase/Postgres bug | `debugging-and-error-recovery`, `source-driven-development` | Verify model, DbContext, Npgsql connection string, migration state. |
| SSG/ISR rendering bug (stale content, wrong data) | `debugging-and-error-recovery` | Check `revalidate`, `generateStaticParams`, and fetch caching in Next.js pages. |
| Browser UI, console, network, or CORS bug | `debugging-and-error-recovery`, `browser-testing-with-devtools` | Inspect console, network tab, response shape, and CORS headers. |
| Frontend layout or interaction bug | `browser-testing-with-devtools`, `frontend-ui-engineering` | Verify in real browser, check responsive layout and accessibility. |
| SEO regression (missing meta, wrong title, no index) | `debugging-and-error-recovery` | Inspect Next.js `metadata` export, `<head>` output, and page render mode. |
| Performance bug (slow API, slow page load) | `performance-optimization` | Measure first, identify bottleneck (N+1 query, large payload, no caching), fix, measure again. |
| Recent regression after a change | `debugging-and-error-recovery`, `code-review-and-quality` | Inspect recent diff, identify behavior change, review fix before completion. |
| High-risk or cross-module fix | `doubt-driven-development`, `code-review-and-quality` | Challenge assumptions, check callers, review correctness and security impact. |

---

## Project-Specific Debug Paths

### Backend API Bug
1. Check `backend/Controllers/` route and binding.
2. Check request/response models in `backend/Models/`.
3. Check EF Core query in `AppDbContext` or related service.
4. Check the corresponding Next.js fetch call for route/payload alignment.
5. Verify with `dotnet build backend/backend.sln`.

### Auth Bug
1. Check `AuthController` token generation logic.
2. Check JWT middleware config in `backend/Program.cs`.
3. Verify `[Authorize]` attribute is on the correct endpoints.
4. Check that the frontend sends `Authorization: Bearer <token>` for protected calls.

### Frontend (Next.js) Bug
1. Check the page file under `frontend/app/` for data fetching and rendering logic.
2. Check `generateStaticParams` and `revalidate` for ISR pages.
3. Check `metadata` export for SEO-related bugs.
4. Run `npm run build` — build output reports SSG/ISR/dynamic mode per page.

### Database / EF Core Bug
1. Check `AppDbContext`, `Post`, `Tag` models.
2. Confirm whether a schema change requires a new migration.
3. Check connection string is loaded from environment variables correctly.
4. Run `dotnet ef migrations list` and `dotnet ef database update` if tooling is available.

---

## Anti-Patterns
- Do not guess from symptoms without reading the error or repro path.
- Do not add broad `try/catch` blocks to hide the real failure.
- Do not change API routes without updating the corresponding Next.js fetch calls.
- Do not change persisted models without creating an EF Core migration.
- Do not commit connection strings, JWT secrets, or API keys.
- Do not claim fixed until the relevant verification was run or explicitly reported as not run.

## Completion Format

```markdown
Root cause:
- ...

Changed:
- ...

Verified:
- [pass/fail/not run] `command or manual check`

Residual risk:
- ...
```
