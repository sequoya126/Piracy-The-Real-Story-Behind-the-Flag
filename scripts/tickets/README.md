# Tickets

Each agent gets its own folder under `scripts/tickets/`.

## OpenCode folders

- `OpenCode/open/` — tickets not started yet
- `OpenCode/pending/` — tickets in progress or waiting for review
- `OpenCode/closed/` — completed tickets

When work on a ticket is committed, move that ticket's Markdown file into `OpenCode/closed/` in the same commit as the related changes.
