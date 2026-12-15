# Status

Where the work in progress stands, so the next agent can pick it up.
The agent that just worked replaces the fields below in every commit
(see "Handoff between agents" in [`AGENTS.md`](../AGENTS.md)); Git keeps
the history. Plans live in [`roadmap.md`](roadmap.md).

- Updated: 2026-12-15 by claude
- Issue: none (the owner asked in chat for a refactor screening)
- Branch: `claude/project-thread-td78ui`: merges duplicated CSS rules in
  `src/character-panel.css` (44 lines fewer, no rendering change), the
  first of four refactor PRs from the screening.
- Done: #78 merged the 80% coverage floor (decision 0013, with the
  owner's Why). On this branch, the icon squares, the detail button and
  the hidden slot names share rules; a cascade comparison shows no
  declaration lost or reordered.
- Next: after this PR merges, three more, one at a time: shared browser
  test helpers, `EquipmentBody` taking one `LinkContext`, one loop in
  `parse.ts`. Then the roadmap's Next up: revisiting the tooling freeze
  (decision 0006).
- Open questions: none
