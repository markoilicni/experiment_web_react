---
name: multi-issue-batch
description: >-
  Implements multiple already-defined GitHub issues sequentially with one PR
  each, quality review, auto-merge, then the next issue. Use when the user says
  implement issues, batch implement, or implement these issues on API then WEB.
  Max 3 quality fix loops per issue; merge main on conflicts and continue.
---

# Multi-issue batch (WEB)

Run several **already defined** issues one at a time in this repo. Always use the auto-merge path (quality gate required).

Sibling API repo: `experiment_api`. Prefer finishing API issues first when the user said “API then WEB”. Do not write into the API repo from here.

## Input contract

The user message must include:

- Explicit issue numbers for this WEB repo (and optionally note that API was already done).
- Cross-repo order: if both are requested and API is not done, hand off to API `multi-issue-batch` first.

Do not invent issue scope. If numbers are missing, ask once and stop.

## Per-issue loop

For each WEB issue number in order:

1. Follow `.cursor/skills/issue-implement-pr/SKILL.md` through PR creation (treat as **implement and merge** for the merge gate).
2. If the PR is **CONFLICTING**, merge `origin/main` into the branch, resolve, push, continue. Conflicts do not count as a quality retry.
3. Follow `.cursor/skills/pr-quality-review/SKILL.md`:
   - APPROVE → merge (squash preferred) → cleanup (ff `main`, delete branch, ensure issue closed).
   - REQUEST_CHANGES → implement agent applies the comment → re-review.
   - Max **3** quality review cycles; then stop the whole batch, leave that PR open, report status.
4. Before merge, re-check mergeability; on conflict, merge `main` again and continue.
5. Proceed to the next issue only after the current one is merged (or batch stopped).

Never put multiple issues on one branch.

## After all WEB issues in the list

Report WEB results (issue → PR → merged|blocked). If API issues were also requested and not finished, say so clearly.

## Final report

For each issue: number, PR URL, `merged` or `blocked` (reason), quality passes used.
