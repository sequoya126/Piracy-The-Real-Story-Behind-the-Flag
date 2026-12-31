# Ticket: document the task queue system

Follow `AGENTS.md` and `scripts/agents/CoPilot.md`. Work in `~/site/`.

## Branch

- Start from an up-to-date `main` and work only on `ai/copilot`.
- Never commit directly to `main`, merge, or force-push.

## Goal

Add documentation for the existing local task queue so future readers know how
it is structured and run.

## Files

- New file: `scripts/queue/README.md`

## Instructions

1. Read `scripts/queue.py` and the JSON files in `scripts/queue/` before writing.
2. Document:
   - the purpose of `scripts/queue.py`;
   - the fields used in task JSON files;
   - the difference between supported task types;
   - how validation, retries, skips, file restoration, and commits work;
   - where logs are written;
   - what branch and safety rules the script follows.
3. Include the command to run the queue from the repository root, based on the
   script itself.
4. Do not change `queue.py`, task JSON, or any application code.
5. Do not invent behavior that is not in the code.

## Acceptance checks

- Documentation matches the current queue implementation and JSON files.
- No code or configuration files are changed.
- The document is concise and easy to follow.

## Finishing

Move this ticket from `scripts/tickets/CoPilot/open/` to
`scripts/tickets/CoPilot/closed/` in the same commit as the implementation.
Commit and push `ai/copilot`. Report changed files and validation status.
