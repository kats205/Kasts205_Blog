---
description: Analyze, upgrade, and format raw prompts into execution-ready instructions.
---

# Enhance Prompt Workflow

## Prerequisites
- A raw/draft prompt from user or system prompt needing optimization.

---

## Pipeline

### Phase 1: CLASSIFY — `prompt-leverage` skill
Read `.agents/skills/prompt-leverage/SKILL.md`.

1. Classify intent: Coding / Research / Writing / Analysis / Planning / Review
2. Determine intensity: Light (add constraints) / Standard (full structure) / Deep (reusable pipeline)

### Phase 2: DIAGNOSE — `prompt-engineer` skill
Read `.agents/skills/prompt-engineer/SKILL.md`.

Identify weaknesses:
- Missing constraints → AI can hallucinate
- No role/persona → lacks professional context
- Missing tech stack context → generic output (this project: Next.js + ASP.NET Core + Supabase)
- Vague formatting → "make a list" instead of specific schema
- Too verbose → redundant conversational text

### Phase 3: REWRITE — `prompt-engineering` + `prompt-leverage` skills
Read `.agents/skills/prompt-engineering/SKILL.md`.

Structure using RSCIT framework:
1. **Role:** Professional persona
2. **Situation:** Context, files, tech stack (Next.js App Router, ASP.NET Core 8, PostgreSQL/Supabase, deployed on Vercel + Railway)
3. **Constraints:** What NOT to do
4. **Instructions:** Step-by-step task
5. **Template:** Expected output format + done criteria

### Phase 4: DELIVER
- **Direct Run:** Execute enhanced prompt and return result.
- **Template:** Present in code block with rationale for changes.

---

## Anti-Patterns
- Remove "please" / "thank you" from system prompts
- Replace vague adjectives ("make it good") with specific metrics
- Never use negative-only constraints — always provide the alternative
- Do not omit the project tech stack from context when prompting for code

## Skills Mapping

| Phase | Skill |
|---|---|
| 1 | `prompt-leverage` |
| 2 | `prompt-engineer` |
| 3 | `prompt-engineering`, `prompt-leverage` |
| 4 | _(delivery — no skill)_ |
