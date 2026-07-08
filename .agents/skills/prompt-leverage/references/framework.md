# Prompt Leverage Framework

Use this reference to build execution-ready prompts for Antigravity.

## Framework Structure

`Objective → Context → Work Style → Tool Rules → Output Contract → Verification → Done`

## Block Definitions

### Objective

State the task in one or two lines. Define success in observable terms.

### Context

Specify relevant files, URLs, constraints, assumptions, and information boundaries. Say when the agent must retrieve facts (via `search_web`, `view_file`, `grep_search`) instead of guessing.

### Work Style

Control how the agent approaches the task:

- Go broad first when system understanding matters (`find_by_name`, `list_dir`).
- Go deep where risk or complexity is highest (`view_file` with line ranges).
- Use first-principles reasoning before changing things.
- Re-check with fresh eyes for non-trivial tasks.

### Tool Rules

Define when browsing, file inspection, tests, or external tools are required. Prevent skipping prerequisite checks.

**Antigravity tool categories:**

| Category | Tools | When to Require |
|----------|-------|----------------|
| Exploration | `find_by_name`, `list_dir`, `view_file` | Before any code changes |
| Search | `grep_search` | Finding patterns, usages, definitions |
| Editing | `replace_file_content`, `multi_replace_file_content` | Code modifications |
| Creation | `write_to_file` | New files |
| Execution | `run_command` | Tests, builds, scripts |
| Web | `search_web`, `read_url_content` | External docs, research |
| Browser | `browser_subagent` | Visual verification, interactive pages |
| Output | Artifacts | Structured reports, plans |
| Images | `generate_image` | UI mockups, assets |

### Output Contract

Define exact structure, formatting, and level of detail. Options:
- **Inline response** — for quick answers
- **Artifact** — for structured reports, plans, analysis
- **File** — for code, configs, documentation in the project

### Verification

Require checks for correctness, grounding, completeness, side effects, and better alternatives.

### Done Criteria

Define what must be true before the agent stops.

## Intensity Levels

Use the minimum level that matches the task.

- **Light**: Simple edits, formatting, quick rewrites.
- **Standard**: Typical coding, research, and drafting tasks.
- **Deep**: Debugging, architecture, complex research, or high-stakes outputs.

## Task-Type Adjustments

### Coding
- Emphasize repo context, file inspection, smallest correct change, validation, and edge cases.

### Research
- Emphasize source quality, evidence gathering, synthesis, uncertainty, and citations.

### Writing
- Emphasize audience, tone, structure, constraints, and revision criteria.

### Review
- Emphasize fresh-eyes critique, failure modes, alternatives, and explicit severity.

### Planning
- Emphasize exploration depth, risk assessment, decomposition, and done criteria.

## Prompt Upgrade Heuristics

- Add missing blocks only when they materially improve execution.
- Do not turn a one-line request into a giant spec unless the task is genuinely complex.
- Preserve user language where possible so the upgraded prompt still feels native.
- Prefer concrete completion criteria over vague quality adjectives.

## Upgrade Rubric

An upgraded prompt is good when it:

1. Preserves original intent
2. Reduces ambiguity
3. Sets the right depth and care level
4. Defines the expected output clearly
5. Includes an appropriate verification step
6. Tells the agent when to stop
