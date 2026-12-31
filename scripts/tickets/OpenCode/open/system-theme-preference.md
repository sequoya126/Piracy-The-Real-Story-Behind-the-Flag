# Ticket: respect system light/dark preference on first visit

Work in `~/site/frontend/`.

## Branch

- Pull current `main`, then switch to or create `ai/queue`.
- Never commit directly to `main`.
- Do not merge or force-push.

## Goal

Use the visitor's operating system colour-scheme preference as the initial
night-mode setting when no saved preference exists. Saved choices must continue
to win.

## Files

- `frontend/src/accessibility-essentials/AccessibilityProvider.tsx`
- Existing accessibility files only if needed

## Instructions

1. Read the existing saved night-mode key:
   `accessibility-essentials:night-mode`.
2. If a saved value exists, use it exactly as now.
3. If no saved value exists, initialise night mode from
   `window.matchMedia('(prefers-color-scheme: dark)').matches`.
4. Do not overwrite or remove saved settings.
5. Keep the night-mode toggle, custom colours, contrast warning, and
   translations unchanged.
6. Do not add dependencies or listeners that override later manual choices.

## Acceptance checks

- A fresh browser with a dark system preference starts in night mode.
- A fresh browser with a light system preference starts in light mode.
- Toggling night mode still saves to localStorage and survives reload.
- Previously saved values are respected.
- `npm run build` passes.

## Finishing

Move this ticket from `scripts/tickets/OpenCode/open/` to
`scripts/tickets/OpenCode/closed/` in the same commit as the implementation.
Commit and push `ai/queue`. Report changed files and validation status.
