# Ticket: expand the repository README

Follow `AGENTS.md` and `scripts/agents/CoPilot.md`. Work in `~/site/`.

## Branch

- Start from an up-to-date `main` and work only on `ai/copilot`.
- Never commit directly to `main`, merge, or force-push.

## Goal

Expand the root `README.md` into a clear project overview for new contributors
and future agents.

## Files

- `README.md`

## Instructions

1. Keep the existing project title.
2. Add short sections for:
   - what the project is;
   - repository structure, including `frontend/`, `backend/`, `scripts/`,
     `sources/`, `data/`, and `infra/`;
   - local frontend development commands from `frontend/package.json`;
   - the ticket and agent workflow pointing to `AGENTS.md` and
     `scripts/tickets/README.md`.
3. Describe only folders and commands that actually exist in the repository.
4. Do not make historical claims, invent product features, or change any code
   or configuration files.
5. Keep the document concise and readable.

## Acceptance checks

- README accurately explains the repository layout and local frontend commands.
- References to agent files and ticket folders match the current paths.
- No source or package files are changed.

## Finishing

Move this ticket from `scripts/tickets/CoPilot/open/` to
`scripts/tickets/CoPilot/closed/` in the same commit as the implementation.
Commit and push `ai/copilot`. Report changed files and validation status.
