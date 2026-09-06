---
trigger: always_on
---

# Task Tracking

## When to track
- Use a checklist for substantial features, cross-layer changes, large refactors, or work likely to span sessions.
- Skip a separate task file for questions, reviews, documentation cleanup and small, self-contained edits.
- Track work when the user explicitly requests a plan or checklist, regardless of size.

## Where and what
- Reuse the task's existing checklist. Otherwise create `Docs/Plans/<task-slug>/task.md` before implementation.
- Use one checklist as the source of truth; do not create duplicate tracking files.
- Start with the goal and acceptance criteria, followed by a short list of verifiable outcomes.
- Include relevant verification from `AGENTS.md`; do not create tasks for every tool call.

## Keep it current
- Mark `[x]` after an outcome is achieved, with brief evidence where useful.
- Leave unfinished work unchecked; record blockers and the next action.
- When scope changes, update remaining tasks and briefly explain removed or deferred work.
- Before ending a session, record what is complete, what remains, and any failed or unrun checks.
- Claim completion only when acceptance criteria and required checks are satisfied; explicitly report limitations.

## Example
```markdown
# Task: Update blog filtering
Goal: Readers can filter posts in both VI and EN.

- [ ] Align the backend query and frontend request.
- [ ] Implement the filter and translated labels.
- [ ] Verify filtered and empty results in the browser.
- [ ] Run relevant checks from AGENTS.md and record results.

Next action:
Blockers:
Verification:
```
