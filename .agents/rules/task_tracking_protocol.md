---
trigger: always_on
---

# Task Tracking Protocol

## When Required
- Any request needing an `implementation_plan.md`
- Multi-file implementation or large refactoring
- Any process spanning **3+ distinct steps**

## Exempt
- Single-file quick edits or bug fixes
- Q&A, code reviews, explanations
- Routine operations under 3 steps

## File Creation
Create `task.md` artifact **BEFORE** writing production code.

## Checklist Format
Atomic tasks (one action = one checkbox), grouped by phase:

```markdown
### Phase 1: Foundation
- [ ] Create data model in `lib/features/<name>/data/models/`
- [ ] Register dependency in `init_dependencies.dart`

### Phase 2: Implementation
- [ ] Create BLoC events and states
- [ ] Write unit tests for use case
```

## Execution Rules (Non-Negotiable)
1. **Real-time updates:** Mark `[x]` immediately after each step succeeds.
2. **No batch updating:** Never code 4 steps then update all at once.
3. **Evidence-based:** Do not mark `[x]` unless verified (`flutter analyze`, test pass, app runs).
4. **Immutable history:** If requirements change, strike through (`~~- [ ] Cancelled~~`) and append new tasks.

## Definition of Done
- Every checkbox in `task.md` is `[x]` or struck through.
- Final self-review confirms no skipped steps.

## Skills Used
- `planning` — task decomposition
- `lint-and-validate` — verification
