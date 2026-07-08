# Quality Rules

## Before Editing
- Read the file being changed and one nearby example of the same pattern.
- For API changes, inspect controller, request/response model, and the Next.js fetch call together.
- For library syntax or CLI usage, fetch current docs with Context7.
- For EF Core or Npgsql-specific behavior, verify against current docs — APIs change across versions.

## Verification

### Backend
- After any change: `dotnet build backend/backend.sln` must pass with 0 errors.
- After model or schema change: generate and apply a new EF Core migration; confirm it applies cleanly.
- After auth change: manually verify that protected endpoints reject requests without a valid JWT.

### Frontend (Next.js)
- After any change: `npm run build` from `frontend/` must pass without TypeScript or lint errors.
- After a page change: verify SSG/ISR output is correct (`next build` output shows page mode).
- After fetch/API integration: test that the data renders correctly in both dev (`npm run dev`) and build.

### Cross-Layer
- After adding or changing a route: verify the frontend fetch URL matches the backend route exactly.
- After adding a required env var: update `.env.example` (committed) and document in README.

## Completion Standard
- Report exactly which checks passed, failed, or were not run.
- Do not claim an API endpoint works unless it was exercised (curl, Thunder Client, or frontend request).
- Do not claim a page renders correctly unless it was viewed in a browser or `next build` confirmed it.
- Keep fixes scoped to the requested behavior.
