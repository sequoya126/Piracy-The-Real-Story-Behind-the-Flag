# Ticket: add a minimal backend health endpoint

Follow `AGENTS.md` and `scripts/agents/CoPilot.md`. Work in `~/site/`.

## Branch

- Start from an up-to-date `main` and work only on `ai/copilot`.
- Never commit directly to `main`, merge, or force-push.

## Goal

Add a small dependency-free Python HTTP health endpoint for future backend work.

## Files

- New file: `backend/server.py`
- Optional: `backend/README.md`

## Instructions

1. Use only the Python standard library (for example, `http.server`).
2. Listen on `127.0.0.1` by default and allow the port to be configured through
   an environment variable such as `PORT`.
3. Handle `GET /health` and return JSON with an `ok` status and the service name.
4. Return `404` for unknown paths and use JSON or plain text consistently.
5. Keep the implementation small and easy to extend with future routes.
6. Do not add authentication, databases, or third-party packages.
7. Add a short run command in `backend/README.md` if you create it.

## Acceptance checks

- Running the server locally makes `GET /health` return a successful response.
- Unknown routes return `404`.
- The server binds only to localhost by default.
- No new dependencies are added.
- Any Python syntax check you can run passes.

## Finishing

Move this ticket from `scripts/tickets/CoPilot/open/` to
`scripts/tickets/CoPilot/closed/` in the same commit as the implementation.
Commit and push `ai/copilot`. Report changed files and validation status.
