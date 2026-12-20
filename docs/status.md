# Status

Where the work in progress stands, so the next agent can pick it up.
The agent that just worked replaces the fields below in every commit
(see "Handoff between agents" in [`AGENTS.md`](../AGENTS.md)); Git keeps
the history. Plans live in [`roadmap.md`](roadmap.md).

- Updated: 2026-12-20 by claude
- Issue: none (the owner asked in chat whether Dependabot PR #84 was
  safe to merge)
- Branch: `claude/project-thread-i8ogsn`: #84's dev-dependency bumps
  (lockfile only) plus the fix its browser job needs. Vite 8.4 refuses a
  second dev or preview server of the same project ("Found another Vite
  preview process"), and the browser tests start two previews.
- Done: the bumps, taken as #84 has them; `--bypass-lock` on the
  browser tests' dev server and next demo, `scripts/preview.mjs` and
  `scripts/pr-media.mjs` (this worktree's server only), and the Vite range
  raised to `^8.4.1` (8.3 rejects the flag). `check.sh` passes here up to
  the browser step, whose servers now all start; Chromium can't be
  downloaded in this environment, so CI runs the browser tests.
- Next: the owner merges this PR and closes #84.
- Open questions: none
