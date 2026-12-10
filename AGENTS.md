# AGENTS.md

Instructions for every AI coding agent in this repository: Claude Code,
Codex CLI, Antigravity CLI or any other. The project's rules (commands,
architecture, versioning and releases, hard constraints, workflow) are in
[`CLAUDE.md`](CLAUDE.md). Read it before starting: its rules apply to
every agent, not only Claude Code, which loads this file from there.

## Handoff between agents

More than one agent may work here, and one may pick up where another
stopped, for instance when a usage limit cuts a task short. They never
talk to each other; they hand off through this file,
[`docs/status.md`](docs/status.md) and GitHub issues.

- Before starting, read `docs/status.md` and the issue you were given.
- Work on a branch named for the agent: `claude/…`, `codex/…` or `agy/…`
  (Antigravity CLI).
- Update `docs/status.md` in every commit, not only at the end: a limit
  can stop an agent mid-task, and the next one starts from that file.
  Replace its fields rather than adding a log; Git keeps the history.
- Open a PR and stop there; never merge it. The owner merges.
- Issues meant for an agent carry one label saying which: `agent:claude`
  (Claude Code), `agent:codex` (Codex CLI) or `agent:free` (a free tool,
  such as Antigravity CLI or Ollama).
