# Ticket: add a Profile popup page

Work in `~/site/frontend/`. Reuse the existing About popup pattern.

## Branch

- Pull current `main`, then switch to or create `ai/queue`.
- Never commit directly to `main`.
- Do not merge or force-push.

## Goal

Create a Profile page that opens as a modal popup, matching the existing
About dialog's visual and accessibility behaviour.

## Files

- New component: `frontend/src/Profile.tsx`
- Existing integration: `frontend/src/App.tsx`
- Optional translations: `frontend/src/accessibility-essentials/translations.ts`
- Existing navbar: `frontend/src/Navbar.tsx`

## Instructions

1. Read `frontend/src/About.tsx` and copy its native `<dialog>` pattern.
2. Add a new `Profile` component with placeholder content for now.
3. Include a heading, short placeholder profile text, and a `Features`
   button inside or below the dialog.
4. Add a close button that returns focus to the page naturally.
5. Use existing accessibility colour variables:
   `--accessibility-bg`, `--accessibility-fg`, and
   `--accessibility-accent` when useful.
6. Integrate the popup with the app and navbar. Replace the placeholder
   Profile text in `Navbar.tsx` with a real button if needed.
7. Add English/French text through the existing translation system if
   translations are already used for visible text and aria-labels.
8. Do not add authentication, accounts, images, storage, or APIs yet.
9. Do not install dependencies.

## Acceptance checks

- Profile can be opened and closed by keyboard and mouse.
- It has the same general style as the About popup.
- The page remains responsive and night-mode compatible.
- The `Features` button is visible but can remain non-functional until the
  next feature task, or open a placeholder if that is easiest.
- `npm run build` passes.

## Finishing

Commit each changed file clearly and push `ai/queue`. Report files changed,
branch and commit names, and the build result.
