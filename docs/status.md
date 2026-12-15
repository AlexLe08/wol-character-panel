# Status

Where the work in progress stands, so the next agent can pick it up.
The agent that just worked replaces the fields below in every commit
(see "Handoff between agents" in [`AGENTS.md`](../AGENTS.md)); Git keeps
the history. Plans live in [`roadmap.md`](roadmap.md).

- Updated: 2026-12-15 by claude
- Issue: none (the owner asked in chat for a refactor screening)
- Branch: `claude/project-thread-td78ui`: `EquipmentBody` takes one
  `LinkContext` prop in place of seven separate ones (25 lines fewer, no
  markup change), the third of four refactor PRs from the screening.
- Done: #86 merged the shared browser test helpers. On this branch,
  `EquipmentPanel` builds the `LinkContext` and `CharacterWindow` passes
  its own; `compare-markup` finds 0 of 7620 renders differ.
- Next: after this PR merges, the last one: one loop in `parse.ts` for
  tabs, pages and blocks. Then the roadmap's Next up: revisiting the
  tooling freeze (decision 0006).
- Open questions: none
