# Status

Where the work in progress stands, so the next agent can pick it up.
The agent that just worked replaces the fields below in every commit
(see "Handoff between agents" in [`AGENTS.md`](../AGENTS.md)); Git keeps
the history. Plans live in [`roadmap.md`](roadmap.md).

- Updated: 2026-12-13 by claude
- Issue: none (the owner asked in chat)
- Branch: `claude/project-thread-td78ui` (PR #78): coverage thresholds an
  80% floor (decision 0013), with the owner's Why now in the record.
  `main` merged in to clear a conflict in `docs/roadmap.md`, both Done
  entries kept.
- Done: 2.0.0 released on 2026-11-26 (#75); the after-2.0.0-tag checks
  are recorded (#83). On this branch, `vitest.config.ts` is at
  80/80/80/80 and `CLAUDE.md`, the `reviewer` agent and decision 0013 say
  a threshold never goes below 80.
- Next: #78 and #80 (Dependabot's dev-dependency bumps) wait on the
  owner's merge. After #78, four refactor PRs, one at a time: merge
  duplicated CSS rules, shared browser test helpers, `EquipmentBody`
  taking one `LinkContext`, one loop in `parse.ts`. Then the roadmap's
  Next up: revisiting the tooling freeze (decision 0006).
- Open questions: none
