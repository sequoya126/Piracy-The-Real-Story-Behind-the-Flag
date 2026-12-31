# Ticket: add a safe Makefile clean target

Follow `AGENTS.md` and `scripts/agents/CoPilot.md`. Work in `~/site/`.

## Branch

- Start from an up-to-date `main` and work only on `ai/copilot`.
- Never commit directly to `main`, merge, or force-push.

## Goal

Add a safe `make clean` target that removes only generated build and
Python cache output.

## Files

- Existing file: `Makefile`

## Instructions

1. Remove generated Python `__pycache__` directories under `scripts/`.
2. Remove the Vite `frontend/dist/` build directory.
3. Do not delete source files, package files, dependencies, Git files, or
   environment files.
4. Use explicit, predictable paths rather than broad delete patterns.
5. Print a short confirmation after cleanup if useful.
6. Do not add dependencies.

## Acceptance checks

- `make clean` removes `frontend/dist/` and Python caches.
- Running `make clean` again succeeds without error.
- Source files and repository configuration remain unchanged.
- `make check` remains usable after cleanup.

## Finishing

Move this ticket to `scripts/tickets/CoPilot/closed/` in the same commit
as the implementation. Commit and push `ai/copilot`.
