---
description: Plan a new feature from scratch — discovery, approach, risk assessment, task decomposition.
---

# Plan Feature Workflow

> **Constraint:** Task lists MUST comply with `.agents/rules/task_tracking_protocol.md`.

## Prerequisites
- Clear feature request from user.
- Know which layer is affected: Frontend (Next.js), Backend (ASP.NET Core), Database (EF Core/Supabase), or all three.

---

## Steps

### 1. Read Planning Skill
Read `.agents/skills/planning-and-task-breakdown/SKILL.md` for full methodology.

### 2. Discovery
Explore the codebase:
- `codegraph_search` / `grep_search` → find similar patterns or existing implementations.
- `view_file` → read relevant controller, model, page, or fetch call.
- Check `AGENTS.md` and `.agents/rules/project.md` → architecture rules, approved dependencies.

Create artifact `discovery.md` with findings.

### 3. Synthesis
- **Gap Analysis:** What exists vs what's needed.
- **1–3 approaches** with tradeoffs.
- **Risk per layer:** LOW / MEDIUM / HIGH (Backend, Frontend, DB, Auth).

Create artifact `approach.md`.

### 4. Decompose into Tasks
Break feature into ordered tasks:
- Clear acceptance criteria per task.
- File scope (which files are touched).
- Dependencies between tasks (e.g., migration must come before controller).

Create artifact `task.md` using format from `.agents/rules/task_tracking_protocol.md`.

### 5. Execute Sequentially
For each task:
1. Implement changes.
2. Verify:
   - Backend change → `dotnet build backend/backend.sln`
   - DB change → `dotnet ef database update`
   - Frontend change → `npm run build` from `frontend/`
3. Mark `[x]` in `task.md` **immediately** after success.
4. Move to next task.

### 6. Final Verification

**Backend:**
```bash
cd backend
dotnet build backend.sln
dotnet ef database update
```

**Frontend:**
```bash
cd frontend
npm run build
```

**Cross-layer:**
- Verify API route in backend matches fetch call in Next.js page/component.
- Confirm protected endpoints reject unauthenticated requests.
- Confirm public GET endpoints return correct data without a token.

---

## Skills Mapping

| Step | Skill |
|---|---|
| 1 | `planning-and-task-breakdown` |
| 2–3 | _(exploration — no skill)_ |
| 4 | `planning-and-task-breakdown`, `task_tracking_protocol` (rule) |
| 5 | `incremental-implementation`, `test-driven-development` |
| 6 | `code-review-and-quality` |