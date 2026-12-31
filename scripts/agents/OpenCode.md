# OpenCode Agent Instructions

These rules apply to OpenCode in addition to the shared rules in `AGENTS.md`.

## Code quality

- Generate clean, readable code.
- Follow existing project patterns and dependencies.
- Avoid unnecessary abstractions.
- Ask for clarification when requirements are unclear.
- Keep changes focused on the task.

## Branches and commits

- Never commit or push directly to `main`.
- Work only on `ai/opencode`. Do not commit to `ai/copilot`, `ai/queue`, or another agent's branch.
- Make small, reviewable commits.
- Report the branch, commit, and changed files when finished.

## Tickets

- Read tickets from `scripts/tickets/OpenCode/open/`.
- While a ticket is in progress, it may be moved to `scripts/tickets/OpenCode/pending/`.
- When committing the finished work, move the ticket file to `scripts/tickets/OpenCode/closed/` in the same commit.

## Dependencies and safety

- Do not install, update, or remove dependencies unless the ticket explicitly allows it.
- Do not merge or force-push.
- Explain before making irreversible or destructive changes.

## Validation

- Run the relevant build or validation commands.
- Report the commands you ran and any issue that could not be verified.

## Finishing

- Report changed files and the validation status.
- Mention anything you could not verify.
