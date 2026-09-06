# Kasts205 Blog — Agent Guide

## Start here
- Check `git status --short`; preserve existing user changes and keep work scoped to the request.
- Read `.agents/rules/project.md` before changing app behavior; it owns architecture, API/auth contracts and frontend conventions.
- Read `.agents/rules/quality.md` before editing and reporting completion; it owns verification commands and release safeguards.
- For substantial implementation, follow `.agents/rules/task_tracking_protocol.md`. Load only relevant skills and references.
- Verify implementation facts against source. Resolve conflicting guidance using the ownership above.

## Project map
- `frontend/`: Next.js App Router, React, TypeScript and pnpm. Routes live in `app/[locale]/`; shared UI in `components/`.
- `backend/PortfolioBlog.Api/`: ASP.NET Core API, EF Core and PostgreSQL.
- `DESIGN.md`: design reference. `Docs/`: plans and reference documents.
- Exact dependency versions live in the frontend package manifest and backend project file.

## Documentation
- Use official documentation for the installed or requested version. For Codex and other OpenAI products, use OpenAI Docs and local CLI help.

## Automatic tool routing
- Infer the smallest useful toolset from the prompt; do not require the user to name a tool or run a command.
- Use CodeGraph first for symbols, callers, callees, imports, dependencies, impact analysis, affected tests and request-flow tracing. Sync after batch changes when its watcher has not caught up.
- Use Codebase Memory for repository-wide architecture, cross-layer discovery, clusters and hotspots.
- After completing a cross-layer feature, structural refactor, or a batch/merge/pull changing many source files, refresh Codebase Memory once before reporting completion. Skip isolated small edits and documentation-only changes.
- Prefer the MCP `index_repository` tool with `repo_path` set to the current checkout's resolved root, `mode: moderate` and `persistence: false`. Reuse a project name only when its indexed root matches this checkout; otherwise let the tool derive the name to avoid overwriting another checkout's index.
- CLI fallback: from the repository root, run `./tools/codebase-memory-mcp.exe cli index_repository --repo-path . --mode moderate --persistence false` when that executable exists; otherwise use an installed `codebase-memory-mcp` command. Check `index_status` for the returned project and report refresh failures instead of claiming the index is current.
- Read source directly for a named file, exact text, configuration, documentation, logs and final verification. Source is authoritative when an index conflicts with it.
- If a tool is unavailable or stale, state the limitation briefly and continue with the narrowest reliable source-based fallback.

## Development
- Frontend: run `pnpm dev` from `frontend/`.
- Backend: run `dotnet run --project backend/PortfolioBlog.Api/PortfolioBlog.Api.csproj` from the repository root.

## Output
- Keep progress and final responses concise; provide detail when requested or needed to explain a failure.
- Do not repeat patches, full file contents or line-by-line diffs in responses.
- Summarize edits as `Edited <file> (+N -N)` using verified counts for the current change; omit counts if unavailable.
- Report verification briefly. These rules govern agent output, not automatic CLI diff rendering.
