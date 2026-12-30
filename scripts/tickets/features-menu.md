# Ticket: add the Profile Features menu

Work in `~/site/frontend/`.

## Branch

- Pull current `main`, then switch to or create `ai/queue`.
- Never commit directly to `main`.
- Do not merge or force-push.

## Goal

Add a simple menu attached to the Profile popup's `Features` button. The
menu should contain exactly two options:

1. `Add Review`
2. `View Reviews`

## Existing context

- Profile popup: `frontend/src/Profile.tsx`, once it exists
- About popup pattern: `frontend/src/About.tsx`
- Navbar: `frontend/src/Navbar.tsx`

## Instructions

1. Add a `Features` button to the Profile popup.
2. Pressing it opens a small menu with exactly the two labels above.
3. Use existing React state and CSS only.
4. Each option may open a placeholder popup or set a visible placeholder
   label for now. Do not implement the complete review features here.
5. Add an accessible expanded state and close behaviour where practical:
   `aria-expanded`, `aria-controls`, Escape, and outside-click close.
6. Keep the menu within the viewport on mobile and desktop.
7. Add English/French labels through `translations.ts` if the project uses
   translated visible text.
8. Do not add dependencies, routing libraries, or review storage.

## Acceptance checks

- `Features` toggles the menu predictably.
- Only `Add Review` and `View Reviews` appear.
- Mouse and keyboard users can operate the controls.
- The menu works inside the Profile popup and does not overflow.
- Night mode and custom colours are preserved.
- `npm run build` passes.

## Finishing

Commit the implementation and push `ai/queue`. Report changed files and
whether any review links remain placeholders.
