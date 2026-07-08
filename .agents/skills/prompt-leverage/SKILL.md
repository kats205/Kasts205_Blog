---
name: prompt-leverage
description: Strengthen a raw user prompt into an execution-ready instruction set for Antigravity or another AI agent. Use when the user wants to improve an existing prompt, build a reusable prompting framework, wrap the current request with better structure, add clearer tool rules, or create a hook that upgrades prompts before execution.
---

# Prompt Leverage

Turn the user's current prompt into a stronger working prompt without changing the underlying intent. Preserve the task, fill in missing execution structure, and add only enough scaffolding to improve reliability.

## Workflow

1. Read the raw prompt and identify the real job to be done.
2. Infer the task type: coding, research, writing, analysis, planning, or review.
3. Rebuild the prompt using the framework blocks from `references/framework.md`.
4. Keep the result proportional: do not over-specify a simple task.
5. Return both the improved prompt and a short explanation of what changed when useful.

## Transformation Rules

- Preserve the user's objective, constraints, and tone unless they conflict.
- Prefer adding missing structure over rewriting everything stylistically.
- Add context requirements only when they improve correctness.
- Add tool rules only when tool use materially affects correctness.
- Add verification and completion criteria for non-trivial tasks.
- Keep prompts compact enough to be practical in repeated use.

## Framework Blocks

Use these blocks selectively based on the task complexity.

### Objective
State the task in one or two lines. Define success in observable terms.

### Context
Specify relevant files, URLs, constraints, assumptions, and information boundaries.
Say when the agent must retrieve facts (via `search_web`, `view_file`) instead of guessing.

### Work Style
Control how the agent approaches the task:
- Go broad first when system understanding matters (use `find_by_name`, `list_dir`).
- Go deep where risk or complexity is highest (use `view_file` with line ranges).
- Use first-principles reasoning before changing things.
- Re-check with fresh eyes for non-trivial tasks.

### Tool Rules
Define when browsing, file inspection, tests, or external tools are required.
Prevent skipping prerequisite checks.

**Antigravity-specific tool guidance:**
- Use `grep_search` before editing to understand existing patterns
- Use `view_file` to read surrounding context before modifying code
- Use `run_command` to verify changes (tests, build, lint)
- Use `search_web` + `read_url_content` for external documentation
- Use `browser_subagent` for visual verification of UI changes

### Output Contract
Define exact structure, formatting, and level of detail.
Specify whether output should be an artifact, a file, or inline response.

### Verification
Require checks for correctness, grounding, completeness, side effects, and better alternatives.

### Done Criteria
Define what must be true before the agent stops.

## Intensity Levels

Use the minimum level that matches the task:

| Level | Use For | Blocks Required |
|-------|---------|----------------|
| **Light** | Simple edits, formatting, quick rewrites | Objective, Done Criteria |
| **Standard** | Typical coding, research, drafting | Objective, Context, Output, Done |
| **Deep** | Debugging, architecture, complex research | All blocks recommended |

## Task-Type Adjustments

### Coding
- Emphasize repo context (`view_file`, `grep_search`), smallest correct change, validation via `run_command`, and edge cases.

### Research
- Emphasize source quality (`search_web`, `read_url_content`), evidence gathering, synthesis, uncertainty, and citations.

### Writing
- Emphasize audience, tone, structure, constraints, and revision criteria.

### Review
- Emphasize fresh-eyes critique, failure modes, alternatives, and explicit severity.

### Planning
- Emphasize exploration depth (`find_by_name`, `list_dir`), risk assessment, decomposition, and done criteria.

## Output Modes

Choose one mode based on the user request:

- **Inline upgrade**: Provide the upgraded prompt only.
- **Upgrade + rationale**: Provide the prompt plus a brief list of improvements.
- **Template extraction**: Convert the prompt into a reusable fill-in-the-blank template.
- **Hook spec**: Explain how to apply the framework automatically before execution.

## Hook Pattern

When the user asks for a hook, model it as a pre-processing layer:

1. Accept the current prompt.
2. Classify the task and risk level.
3. Expand the prompt using the framework blocks.
4. Return the upgraded prompt for execution.
5. Optionally keep a diff or summary of injected structure.

## Quality Bar

Before finalizing, check the upgraded prompt:

- Still matches the original intent
- Does not add unnecessary ceremony
- Includes the right verification level for the task
- Gives the agent a clear definition of done
- Uses Antigravity-native tool references (not MCP/external)

If the prompt is already strong, say so and make only minimal edits.

## Example

### Before (raw prompt)

```
Fix the login page, it's broken
```

### After (upgraded — Standard intensity)

```
**Objective**: Diagnose and fix the login page issue so users can successfully log in.

**Context**:
- Explore login-related code: `grep_search` for "login", "auth", "signin"
- Read the login component/route with `view_file`
- Check recent changes: `run_command "git log --oneline -10 -- <login-file>"`

**Verification**:
- Run existing tests: `run_command "npm test -- --filter login"`
- Manual verification via `browser_subagent` to confirm login flow works
- Ensure no other tests break: `run_command "npm test"`

**Done when**:
- Login flow works end-to-end
- All existing tests pass
- Root cause documented in response
```
