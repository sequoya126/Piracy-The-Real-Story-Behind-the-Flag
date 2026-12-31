# Tickets

Each agent gets its own folder under `scripts/tickets/`.

## Folders

Each agent folder has the same three status folders:

- `open/` — tickets not started yet
- `pending/` — tickets in progress or waiting for review
- `closed/` — completed tickets

When work on a ticket is committed, move that ticket's Markdown file into the
same agent's `closed/` folder in the same commit as the related changes.

## Agents

| Agent | Ticket folder | Branch | Instructions |
|---|---|---|---|
| OpenCode | `scripts/tickets/OpenCode/` | `ai/opencode` | `scripts/agents/OpenCode.md` |
| CoPilot | `scripts/tickets/CoPilot/` | `ai/copilot` | `scripts/agents/CoPilot.md` |

Agents must only read, move, and work from their own ticket folder and must only
commit to their assigned branch.
