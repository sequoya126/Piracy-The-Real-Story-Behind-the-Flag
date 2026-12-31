# Ticket: add a sources Markdown checker

Follow `AGENTS.md` and `scripts/agents/CoPilot.md`. Work in `~/site/`.

## Branch

- Start from an up-to-date `main` and work only on `ai/copilot`.
- Never commit directly to `main`, merge, or force-push.

## Goal

Add a standard-library Python script that checks the structure of
`sources/*/sources.md` files without changing citations or inventing claims.

## Files

- New file: `scripts/check_sources.py`

## Instructions

1. Find every `sources/*/sources.md` file.
2. Check that each file has a top-level heading and the expected table columns:
   `Claim`, `Source`, `Link`, `Confidence`.
3. Report files with missing tables, malformed table rows, or empty source files
   with clear file and line information.
4. Do not require every table to contain claims yet; current empty tables must
   be valid.
5. Print a readable summary and exit non-zero only for structural errors.
6. Do not edit source files, add claims, or add dependencies.
7. Keep the script small and easy to extend later.

## Acceptance checks

- Running the script on the current `sources/` tree succeeds.
- A temporary malformed source table produces a clear error and non-zero exit.
- No files under `sources/` are modified.

## Finishing

Move this ticket from `scripts/tickets/CoPilot/open/` to
`scripts/tickets/CoPilot/closed/` in the same commit as the implementation.
Commit and push `ai/copilot`. Report changed files and validation status.
