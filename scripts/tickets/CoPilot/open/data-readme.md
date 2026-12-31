# Ticket: document the events data file

Follow `AGENTS.md` and `scripts/agents/CoPilot.md`. Work in `~/site/`.

## Branch

- Start from an up-to-date `main` and work only on `ai/copilot`.
- Never commit directly to `main`, merge, or force-push.

## Goal

Add a concise `data/README.md` explaining the existing `events.csv` data file
and its columns.

## Files

- New file: `data/README.md`

## Instructions

1. Inspect `data/events.csv` and any existing scripts that reference it.
2. Document the exact current header columns and the fact that the file
   currently contains only the header.
3. Explain the expected meaning of each column based only on its name and
   existing repository usage; mark uncertain formats as not yet defined rather
   than guessing.
4. State that new rows must be backed by cited sources and must not be invented.
5. Do not edit `data/events.csv`, add sample claims, or add dependencies.

## Acceptance checks

- `data/README.md` mentions every existing column accurately.
- No historical claims or invented data are added.
- `data/events.csv` is unchanged.

## Finishing

Move this ticket from `scripts/tickets/CoPilot/open/` to
`scripts/tickets/CoPilot/closed/` in the same commit as the implementation.
Commit and push `ai/copilot`. Report changed files and validation status.
