# Quality Rules

This file owns verification commands and completion checks. Run checks for the changed layer only.

## Before Editing
- Read affected files and a nearby example.
- For API changes, inspect the controller, DTO/model and frontend caller together.

## Required Checks
Frontend commands run from `frontend/`; backend commands run from the repository root.

| Change | Verification |
| --- | --- |
| TypeScript/types | `pnpm exec tsc --noEmit` |
| Components, imports or code style | `pnpm lint` |
| Layout, routing, i18n or global CSS | Also `pnpm build` |
| Backend C# | `dotnet build backend/PortfolioBlog.Api/PortfolioBlog.Api.csproj` and exercise affected behavior |
| Documentation only | Check paths, references, consistency and `git diff --check`; no app build |

- Run relevant existing tests; add focused regression coverage for behavioral fixes when practical. Do not invent a test command or report unrun tests as passing.
- UI changes: inspect desktop/mobile, affected interactions and console errors; verify both locales for translated or routing changes.
- API integration: verify request URL, payload, status and rendered data, including relevant empty/error states. Demo/fallback content must not mask a failed request.
- Auth changes: check login, authenticated access, unauthenticated rejection, invalid/missing CSRF on writes and logout using the cookie flow.
- Schema changes: review the migration and validate it on a local/test database. Shared/production migration execution requires authorization.
- New environment settings: update the relevant sanitized example (`frontend/.env.example` or `backend/PortfolioBlog.Api/appsettings.Development.example.json`) and setup documentation.

## Completion
- Review the scoped diff and run `git diff --check`; inspect staged files for secrets and unrelated changes before committing.
- Do not stage `.agents/skills/` by default. Keep `skills-lock.json` entries aligned with project-installed skills; global skills are managed separately.
- Report checks as passed, failed or not run, with blockers where applicable.
- A build does not replace lint, API requests or browser verification. Do not claim runtime behavior or visual correctness without exercising it.
- Stop when the requested outcome and relevant checks are complete; report remaining limitations explicitly.
