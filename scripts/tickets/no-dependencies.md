# Ticket: make a small UI improvement without dependencies (React + TypeScript)

Work on the Mac Mini repository at `~/site`. This task is intended for a
small, slow local model. Keep the implementation simple and limited to
one existing React page.

## Branch

- Start from an up-to-date `main` branch.
- Switch to or create `ai/queue`.
- Never commit directly to `main`.
- Do not merge or force-push.

## Goal

Make one small visual or accessibility improvement using only existing
React, CSS, and TypeScript code.

## Strict rule

Do not install, update, or remove any package. Do not edit
`package.json` or lockfiles. No npm dependencies may be added.

## Choose one safe change

Choose only one of these options:

1. Improve the visible focus style of one existing button or link.
2. Add `aria-label` text to one existing icon-only control.
3. Replace one placeholder heading or paragraph with clearer existing copy.
4. Add a responsive CSS rule for one existing section.
5. Improve the contrast of one existing text element using existing
   accessibility variables.

Do not complete every option. Choose the smallest change that can be
verified clearly.

## Instructions

1. Read `frontend/src/App.tsx` and the existing accessibility files.
2. Identify the single smallest change that fits the rules above.
3. Change only one source file unless a small CSS file is already present.
4. Use existing names and patterns. Do not create abstractions or helpers.
5. Preserve night mode, custom colours, translations, and the opening
   animation.
6. If the task is unclear or several files appear equally valid, stop and
   ask for clarification instead of guessing.
7. Run `npm run build` from `frontend/`.

## Acceptance checks

- The selected change works on desktop and narrow screens.
- No dependency or package-lock file was changed.
- No existing feature was removed or renamed.
- The build passes.
- The Git diff contains only the intended files.

## Finishing

Commit the change with a short, clear message. Push `ai/queue` to GitHub
with `git push -u origin ai/queue` if it has no upstream. Report the
branch, commit, files changed, build result, and any clarification needed.
