# Ticket: create generic OpenCode agent instructions

Work on the Mac Mini repository at `~/site`. This task is intended for a
small, slow local model. Keep the file structure and content simple.

## Branch

- Start from an up-to-date `main` branch.
- Switch to or create `ai/queue`.
- Never commit directly to `main`.
- Do not merge or force-push.

## Goal

Create one generic OpenCode instruction file at:

`scripts/agents/OpenCode.md`

Do not change application source files in this task.

## Instructions

1. Create the `scripts/agents/` directory if it does not exist.
2. Create `scripts/agents/OpenCode.md`.
3. Write short, simple Markdown instructions for OpenCode.
4. Explain that OpenCode should:
   - generate clean, readable code;
   - use existing project patterns and dependencies;
   - avoid unnecessary abstractions;
   - ask for clarification when requirements are unclear;
   - never commit or push directly to `main`;
   - work only on `ai/queue` unless a ticket explicitly requests another
     branch;
   - make small, reviewable commits;
   - do not merge or force-push;
   - run relevant build or validation commands;
   - avoid installing dependencies unless the ticket explicitly allows it;
   - explain before making irreversible or destructive changes;
   - report changed files and any issue that could not be verified.
5. Keep the document generic so it can guide future tasks. Do not include
   ticket-specific code or feature names.
6. Use plain Markdown headings and short bullet points.

## Acceptance checks

- `scripts/agents/OpenCode.md` exists.
- The file contains clear branch, code-quality, clarification, validation,
  and dependency rules.
- No application code or package files were changed.
- The change is committed only to `ai/queue`.

## Finishing

Commit the new file with a clear message. Push `ai/queue` to GitHub with
`git push -u origin ai/queue` if it has no upstream. Report the branch,
commit, files changed, and validation status.
