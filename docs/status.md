# Status

Where the work in progress stands, so the next agent can pick it up.
The agent that just worked replaces the fields below in every commit
(see "Handoff between agents" in [`AGENTS.md`](../AGENTS.md)); Git keeps
the history. Plans live in [`roadmap.md`](roadmap.md).

- Updated: 2026-12-15 by claude
- Issue: none (the owner asked in chat for a refactor screening)
- Branch: `claude/project-thread-td78ui`: shares the browser tests'
  focus-ring walk, `box()` and axe check in `browser/helpers.ts` (32
  lines fewer, still 179 tests), the second of four refactor PRs from the
  screening.
- Done: #85 merged the duplicated CSS rules. On this branch,
  `walkFocusRings`, `box()`, `violations()` and the WCAG tags live in
  `browser/helpers.ts`; every assertion stays as it was.
- Next: after this PR merges, two more, one at a time: `EquipmentBody`
  taking one `LinkContext`, then one loop in `parse.ts`. Then the
  roadmap's Next up: revisiting the tooling freeze (decision 0006).
- Open questions: none
