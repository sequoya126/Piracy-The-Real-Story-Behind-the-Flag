# Ticket: connect navbar items to existing pages and actions

Work in `~/site/frontend/`.

## Branch

- Pull current `main`, then switch to or create `ai/queue`.
- Never commit directly to `main`.
- Do not merge or force-push.

## Goal

Replace placeholder navbar spans with clear, accessible links or buttons.
Keep navigation limited to existing sections and popups for now.

## File

- `frontend/src/Navbar.tsx`
- `frontend/src/App.tsx`
- Existing popups/components as needed

## Instructions

1. Inspect the current Navbar labels: Brand, About, Learn, More, Profile.
2. Make `About` open the existing About popup.
3. Make `Profile` open the existing Profile popup when available.
4. Make `Learn` and `More` scroll to named sections when those sections exist,
   or open simple placeholder dialogs temporarily.
5. Make Brand return to the top of the page.
6. Use real `<button>` elements for actions and `<a href="#section">` links
   for in-page navigation where suitable.
7. Preserve the fixed, wrapping navbar layout on mobile.
8. Add visible keyboard focus styles and descriptive aria-labels.
9. Do not add routing or navigation dependencies unless the project already
   uses them.

## Acceptance checks

- Every navbar item has a clear click or keyboard action.
- No placeholder item remains misleading.
- About and Profile popups still work.
- Brand and in-page links do not reload unexpectedly.
- Narrow-screen navbar remains usable.
- `npm run build` passes.

## Finishing

Commit and push `ai/queue`. Report which items connect to real sections or
remain temporary placeholders.
