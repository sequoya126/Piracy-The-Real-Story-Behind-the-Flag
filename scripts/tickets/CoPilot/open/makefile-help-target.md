# Ticket: add a Makefile help target

Follow `AGENTS.md` and `scripts/agents/CoPilot.md`. Work in `~/site/`.

## Branch

- Start from an up-to-date `main` and work only on `ai/copilot`.
- Never commit directly to `main`, merge, or force-push.

## Goal

Add a small `make help` target that lists the repository's available
Makefile shortcuts.

## Files

- Existing file: `Makefile`

## Instructions

1. Add a readable `help` target to the root `Makefile`.
2. List at least `check`, `python-check`, `json-check`, `frontend-build`,
   and `help`.
3. Use only shell and Make syntax already available on macOS/Linux.
4. Keep the output short and easy to scan.
5. Do not modify application source or package files.
6. Do not add dependencies or new scripts.

## Acceptance checks

- `make help` succeeds from the repository root.
- The output identifies every existing Make target.
- `make check` still succeeds.
- No dependencies or package files change.

## Finishing

Move this ticket to `scripts/tickets/CoPilot/closed/` in the same commit
as the implementation. Commit and push `ai/copilot`.
