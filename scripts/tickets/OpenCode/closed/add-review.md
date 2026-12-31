# Ticket: add the Add Review popup

Work in `~/site/frontend/`.

## Branch

- Pull current `main`, then switch to or create `ai/queue`.
- Never commit directly to `main`.
- Do not merge or force-push.

## Goal

Create an `Add Review` popup that lets a visitor prepare a review for later
features. This is a UI-only task; no server or database is required.

## Files

- New component: `frontend/src/AddReview.tsx`
- Existing integration: `frontend/src/Profile.tsx` or `App.tsx`
- Optional translations: `frontend/src/accessibility-essentials/translations.ts`

## Instructions

1. Reuse the existing native `<dialog>` popup pattern from `About.tsx`.
2. Add a form with:
   - name field;
   - review text area;
   - `Save` button;
   - `Cancel` button.
3. Mark both fields clearly with labels.
4. Use local React state only. Optional localStorage storage is acceptable,
   but keep it small and add no account or backend behaviour.
5. Save should show a simple success message and close only if the user
   expects that behaviour.
6. Cancel should close or reset the popup without submitting.
7. Prevent duplicate submission or excessive text only if easy to add.
8. Keep the modal responsive, keyboard accessible, and styled with existing
   accessibility variables.
9. Do not add dependencies or external APIs.

## Acceptance checks

- Name and review fields are keyboard accessible and labeled.
- Save and Cancel behave consistently.
- Validation feedback is readable.
- The popup works from the Profile features menu or a clearly visible
  placeholder link.
- Night mode and mobile layouts work.
- `npm run build` passes.

## Finishing

Commit completed files and push `ai/queue`. Report whether review data is
kept locally or only held temporarily in React state.
