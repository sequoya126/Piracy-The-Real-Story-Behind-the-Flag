# Ticket: document the sources folder format

Follow `AGENTS.md` and `scripts/agents/CoPilot.md`. Work in `~/site/`.

## Branch

- Start from an up-to-date `main` and work only on `ai/copilot`.
- Never commit directly to `main`, merge, or force-push.

## Goal

Add a concise `sources/README.md` explaining the purpose and table format of
the per-topic source files.

## Files

- New file: `sources/README.md`

## Instructions

1. Inspect the existing `sources/*/sources.md` files and `sources/images/`.
2. Document that each topic folder contains a `sources.md` file with a topic
   heading and columns `Claim`, `Source`, `Link`, and `Confidence`.
3. Explain that source tables are for recording evidence and must not contain
   invented claims or sources.
4. Mention that the image file and its `sources.md` belong with the existing
   source assets.
5. Do not edit any existing source files, add claims, or add dependencies.

## Acceptance checks

- `sources/README.md` accurately describes the current folder and table format.
- No historical claims or citations are invented.
- Existing files under `sources/` are unchanged.

## Finishing

Move this ticket from `scripts/tickets/CoPilot/open/` to
`scripts/tickets/CoPilot/closed/` in the same commit as the implementation.
Commit and push `ai/copilot`. Report changed files and validation status.
