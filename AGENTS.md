# Agent rules

These shared rules apply to every agent working in this repository.

- Follow existing patterns. Keep code simple and readable.
- Ask if a requirement is unclear.
- Use only the agent branch assigned below. Never commit to `main`, merge, or force-push.
- Never commit to another agent's branch.
- Make small commits and stage only files for this task.
- No new dependencies unless the ticket allows it.
- Ask before deleting files or running destructive commands.
- Run `npm run build` in `frontend/` before reporting success when frontend code changes.
- Run the relevant build or validation command for other code changes.
- Cite historical claims in `sources/`. Never invent facts.
- Report changed files and anything you could not verify.

## Agent assignments

### OpenCode

- Branch: `ai/opencode`
- Ticket folder: `scripts/tickets/OpenCode/`
- Ticket workflow: read from `open/`, optionally use `pending/`, and move finished tickets to `closed/` in the same commit as the related work.
- Agent instructions: `scripts/agents/OpenCode.md`

### CoPilot

- Branch: `ai/copilot`
- Ticket folder: `scripts/tickets/CoPilot/`
- Ticket workflow: read from `open/`, optionally use `pending/`, and move finished tickets to `closed/` in the same commit as the related work.
- Agent instructions: `scripts/agents/CoPilot.md`
