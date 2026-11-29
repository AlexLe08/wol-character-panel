# Status

Where the work in progress stands, so the next agent can pick it up.
The agent that just worked replaces the fields below in every commit
(see "Handoff between agents" in [`AGENTS.md`](../AGENTS.md)); Git keeps
the history. Plans live in [`roadmap.md`](roadmap.md).

- Updated: 2026-12-15 by claude
- Issue: none (the owner asked in chat for a refactor screening)
- Branch: `claude/project-thread-td78ui`: one loop (`eachValid`) in
  `src/parse.ts` for tabs, pages and blocks, the last of four refactor
  PRs from the screening. Same errors in the same order.
- Done: #87 merged `EquipmentBody` taking one `LinkContext`. On this
  branch, `parseConfig` gives the same result as `main` on 1200 inputs,
  and `compare-markup` finds 0 of 7620 renders differ.
- Next: the roadmap's Next up: revisiting the tooling freeze (decision
  0006).
- Open questions: none
