---
name: issue-implement-pr
description: >-
  Implements one GitHub issue on a feature branch and opens a PR to main.
  Use when the user says work on issue, implement issue, or implement and merge
  issue. Default stops after the PR (manual merge). Auto-merges only when the
  prompt says implement and merge, after pr-quality-review APPROVE.
---

# Issue → implement → PR (WEB)

Repo: `experiment_web_react` (Vite + React). One issue → one branch → one PR. Never commit to `main`.

## Triggers

| User says | Merge behavior |
| --- | --- |
| Work on / implement issue `#N` | Stop after PR; human merges |
| Implement **and merge** issue `#N` | Run `pr-quality-review`, then merge on APPROVE |
| Batch / multi-issue | Caller uses `multi-issue-batch` (always auto-merge path) |

## Steps

1. **Issue** — Confirm `#N` exists (`gh issue view N`). Read the body as the spec. If no number was given, create the issue before coding (see `.cursor/rules/issue-branch-pr.mdc`).
2. **Branch** — From up-to-date `main`: `feat|fix|docs/<n>-short-slug` (example: `feat/16-date-range-tuple`).
3. **Implement** — Scope only to that issue. Follow feature folders and ADRs in `docs/architecture-decisions-react.md`. Obey always-on rules: one component per file; explain-with-comments. Add colocated unit tests (`*.test.ts`) for new behavior.
4. **PR** — Push and `gh pr create --base main` with `Fixes #N` / `Closes #N`, summary, and how to test.
5. **Conflicts (any time before merge)** — If the PR is not mergeable because `main` moved:
   - `git fetch origin main`
   - Merge `origin/main` into the feature branch
   - Resolve conflicts preserving this issue’s intent
   - Push and continue
   - Do not force-push `main`. Use `--force-with-lease` only on a branch this agent owns if a rewrite is unavoidable.
   - If resolution needs a product decision, stop and ask the user.
6. **Merge gate**
   - Default → report the PR URL and stop.
   - **Implement and merge** → read and follow `.cursor/skills/pr-quality-review/SKILL.md`. Merge only on APPROVE (prefer squash). Re-check mergeability immediately before `gh pr merge`; if conflicting, do step 5 and re-run review if substantial code came in from `main`.
7. **Cleanup after auto-merge only** — Checkout `main`, fast-forward to `origin/main`, delete the feature branch local + remote, ensure the issue is closed (short comment naming the merged PR if still open).

## Do not

- Merge on a plain “implement” / “work on issue” prompt.
- Stack multiple issues on one branch.
- Invent API response shapes; align with the Nest OpenAPI / known contracts.
