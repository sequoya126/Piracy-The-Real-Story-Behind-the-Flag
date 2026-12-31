# Ticket: add simple Makefile development helpers

Follow `AGENTS.md` and `scripts/agents/CoPilot.md`. Work in `~/site/`.

## Branch

- Start from an up-to-date `main` and work only on `ai/copilot`.
- Never commit directly to `main`, merge, or force-push.

## Goal

Add a small root `Makefile` with common validation and build shortcuts.

## Files

- New file: `Makefile`

## Instructions

1. Add targets for:
   - compiling Python scripts under `scripts/` with `python3 -m py_compile`;
   - validating JSON files under `scripts/queue/`;
   - running `npm run build` inside `frontend/`.
2. Add a default or `check` target that runs the lightweight validation targets.
3. Use only existing tools (`python3`, `npm`) and no dependencies.
4. Use real tab indentation for recipe lines and keep targets readable.
5. Do not modify application source or package files.
6. If `make` is unavailable locally, verify the underlying commands directly
   and report that limitation.

## Acceptance checks

- Each target runs the documented command from the repository root.
- Python validation and JSON validation succeed on the current tree.
- Frontend build target matches `frontend/package.json`.
- No dependencies or package files are changed.

## Finishing

Move this ticket from `scripts/tickets/CoPilot/open/` to
`scripts/tickets/CoPilot/closed/` in the same commit as the implementation.
Commit and push `ai/copilot`. Report changed files and validation status.
