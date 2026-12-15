# 0013: Coverage thresholds are an 80% floor

Status: Accepted · 2026-12-01

## Context

Coverage thresholds came with the tooling plan
([0006](0006-tooling-freeze.md)): `npm test` runs Vitest with coverage,
and CI's `check` job and `scripts/check.sh` fail below the thresholds in
`vitest.config.ts`. `CLAUDE.md` kept them "just under the current
numbers; raise them when coverage rises, never lower them to pass", and
the `reviewer` agent treated any lowered threshold as a finding. They
went to 97/97/95/97 (statements, branches, functions, lines) with the
character window on 2026-11-12.

A refactor screening on 2026-11-29 found about 250 duplicated lines to
merge. Merging covered code lowers the covered share, and at 97.09%
statements the suite could lose only about 19 covered statements before
failing. #76 moved SlotHover's Escape check into tested functions,
which raised coverage to 98.6/98.4/96.3/99.0 and the thresholds to
98/98/96/98, so the refactors would fit. On 2026-12-01 the owner asked
for the thresholds to go down to about 80%, since some functions or code
don't truly need coverage.

## Decision

The thresholds are 80% for statements, branches, functions and lines: a
floor, not a mark kept just under the current numbers. A threshold
doesn't go below 80 to pass, and new behaviour still gets tests.

**Why:** We don't need more tests just for coverage. I believe in
prioritizing the tests showing that the feature's main goals work first
before worrying about niche edge cases. Lowering this may also help keep
AI in check from possibly trying to create more tests just to fill the
count to make the coverage threshold pass. It is likely that this number
may be tweaked multiple times over development to find an ideal one.

## Consequences

- A refactor or a cut no longer needs new tests only to keep the numbers
  up, and code that isn't worth a test of its own (a thin wrapper, a
  browser-only handler) doesn't hold a change back.
- The gate catches less: at today's numbers (about 98.6% of 587
  statements), roughly 100 covered statements could lose their tests
  before `npm test` fails. A dropped test is left to review: `CLAUDE.md`
  still says new behaviour gets tests and no test is deleted, skipped or
  loosened, and the `reviewer` agent checks both, along with the 80%
  floor.
- The coverage report (`.logs/coverage/`) still shows each file's
  numbers, so a file that loses its tests is visible there.
- Worth revisiting if a regression ships in code the old thresholds would
  have held to a test, or if the floor turns out to block nothing.
