---
trigger: always_on
---

# CodeGraph Protocol

## Context
This project is indexed by CodeGraph (`codegraph init -i` has been run).
The index lives in `.codegraph/` at the project root (gitignored).

## Rules (Non-Negotiable)

1. **Graph-first for code intelligence.** For ANY question involving symbols, function calls, dependencies, or class relationships — query CodeGraph MCP tools BEFORE opening files or running grep.

2. **Mandatory CodeGraph use-cases:**
   - "Where is X called?" → `callers` tool
   - "What does X call?" → `callees` tool
   - "What breaks if I change X?" → `impact` tool
   - "What tests are affected by changing file Y?" → `affected` tool
   - "Find class/function X" → `query` tool
   - "Trace flow from Widget to API" → combine `callers` + `callees`

3. **Sync before querying after batch changes.** If the user just pulled code or edited many files, run `codegraph sync` first to avoid stale results.

4. **Graph is a cache, source is truth.** If CodeGraph results conflict with what the file says, trust the file and report the discrepancy.

5. **Never use grep for symbol lookups** when CodeGraph is available. Reserve grep/file reading for raw text patterns (logs, config values, comments) that are not symbols.
