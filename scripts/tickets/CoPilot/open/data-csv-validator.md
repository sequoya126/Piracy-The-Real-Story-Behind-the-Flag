# Ticket: add an events CSV validator script

Follow `AGENTS.md` and `scripts/agents/CoPilot.md`. Work in `~/site/`.

## Branch

- Start from an up-to-date `main` and work only on `ai/copilot`.
- Never commit directly to `main`, merge, or force-push.

## Goal

Add a small standard-library Python script that validates `data/events.csv`
without changing the data file.

## Files

- New file: `scripts/validate_events.py`

## Instructions

1. Use only Python standard library modules such as `csv`, `pathlib`, and
   `argparse`.
2. Check that `data/events.csv` exists and has the expected header columns:
   `date,lat,lon,pirate,event,source,confidence`.
3. Report the file and row number for malformed rows, wrong column counts,
   non-numeric coordinates, impossible latitude/longitude values, and empty
   required fields.
4. Allow an optional file path argument, defaulting to `data/events.csv`.
5. Print a clear summary and exit non-zero when errors are found.
6. Do not edit or invent data rows, and do not add dependencies.
7. Keep the script readable and structured for future column checks.

## Acceptance checks

- Running the script on the current header-only file succeeds.
- A small temporary malformed CSV produces clear errors and a non-zero exit.
- Missing files are reported cleanly.
- No data files are modified by the script.

## Finishing

Move this ticket from `scripts/tickets/CoPilot/open/` to
`scripts/tickets/CoPilot/closed/` in the same commit as the implementation.
Commit and push `ai/copilot`. Report changed files and validation status.
