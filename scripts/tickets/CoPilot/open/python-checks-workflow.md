# Ticket: add a Python validation CI workflow

Follow `AGENTS.md` and `scripts/agents/CoPilot.md`. Work in `~/site/`.

## Branch

- Start from an up-to-date `main` and work only on `ai/copilot`.
- Never commit directly to `main`, merge, or force-push.

## Goal

Add a lightweight GitHub Actions workflow that validates Python scripts and the
queue JSON files on pushes and pull requests.

## Files

- New file: `.github/workflows/python-checks.yml`

## Instructions

1. Trigger on `push` and `pull_request`.
2. Use a standard Ubuntu runner and the preinstalled `python3`; do not install
   pip packages or Node dependencies.
3. Run a syntax check over Python files under `scripts/` using `python3 -m
   py_compile` or `compileall`.
4. Parse every JSON file under `scripts/queue/` with the standard `json` module.
5. Make the workflow fail clearly if either check fails.
6. Keep the workflow minimal and avoid secrets, deployments, or write
   permissions.

## Acceptance checks

- Workflow YAML is valid and has minimal read-only permissions.
- The Python compile command covers existing scripts and succeeds locally.
- The JSON check covers existing queue files and succeeds locally.
- No application code or package files are changed.

## Finishing

Move this ticket from `scripts/tickets/CoPilot/open/` to
`scripts/tickets/CoPilot/closed/` in the same commit as the implementation.
Commit and push `ai/copilot`. Report changed files and validation status.
