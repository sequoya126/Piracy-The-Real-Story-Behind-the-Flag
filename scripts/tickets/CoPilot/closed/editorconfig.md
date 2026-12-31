# Ticket: add shared editor formatting rules

Follow `AGENTS.md` and `scripts/agents/CoPilot.md`. Work in `~/site/`.

## Branch

- Start from an up-to-date `main` and work only on `ai/copilot`.
- Never commit directly to `main`, merge, or force-push.

## Goal

Add a small `.editorconfig` file so contributors use consistent basic file
formatting across the repository.

## Files

- New file: `.editorconfig`

## Instructions

1. Set UTF-8 encoding, LF line endings, a final newline, and trimming of trailing
   whitespace for general text files.
2. Use 2-space indentation for TypeScript, JSON, YAML, CSS, HTML, and Markdown
   files where appropriate.
3. Use 4-space indentation for Python files.
4. Keep Makefile rules compatible with Make's tab requirement.
5. Do not reformat existing files, install editor extensions, or add packages.

## Acceptance checks

- `.editorconfig` is valid plain text and covers Python, frontend, JSON, YAML,
  Markdown, and Makefiles.
- Existing files are unchanged.
- No dependencies or package files are changed.

## Finishing

Move this ticket from `scripts/tickets/CoPilot/open/` to
`scripts/tickets/CoPilot/closed/` in the same commit as the implementation.
Commit and push `ai/copilot`. Report changed files and validation status.
