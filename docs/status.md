# Status

Where the work in progress stands, so the next agent can pick it up.
The agent that just worked replaces the fields below in every commit
(see "Handoff between agents" in [`AGENTS.md`](../AGENTS.md)); Git keeps
the history. Plans live in [`roadmap.md`](roadmap.md).

- Updated: 2026-12-09 by agy
- Issue: #82
- Branch: `agy/docs-after-tag-checks` (PR #83): records the
  after-2.0.0-tag checks in `docs/roadmap.md`, revised to the review's
  short prose summary. Docs only.
- Done: 2.0.0 released on 2026-11-26 (#75); the last change on `main`
  added `AGENTS.md` and `docs/status.md` (#81). On this branch, all
  after-2.0.0-tag checks passed and `docs/roadmap.md` records them.
- Next: two PRs wait on the owner's merge: #78 (coverage thresholds an
  80% floor, decision 0013) and #80 (Dependabot's dev-dependency bumps).
  The refactors that follow #78 come after it, then the roadmap's Next
  up: revisiting the tooling freeze (decision 0006).
- Open questions: none
