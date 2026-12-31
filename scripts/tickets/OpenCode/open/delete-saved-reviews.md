# Ticket: delete saved reviews from View Reviews

Work in `~/site/frontend/`.

## Branch

- Pull current `main`, then switch to or create `ai/queue`.
- Never commit directly to `main`.
- Do not merge or force-push.

## Goal

Let a visitor remove locally saved reviews from the View Reviews popup without
affecting the sample reviews or adding a backend.

## Files

- `frontend/src/ViewReviews.tsx`
- `frontend/src/reviewStore.ts`
- `frontend/src/accessibility-essentials/translations.ts`
- Optional styles in `frontend/src/page.css`

## Instructions

1. Add a small `deleteReview(id)` helper to `reviewStore.ts` that removes the
   matching review, saves the remaining list under the existing key, and returns
   the updated list.
2. Show a translatable `Delete` button only for saved reviews, never for the
   labelled sample reviews.
3. Use a simple confirmation step before deleting (for example, clicking once
   changes the button to a confirm label and a second click removes the review).
4. Update the visible list immediately after deletion and show the existing
   `No reviews yet.` empty state when the last saved review is removed.
5. Handle unavailable localStorage gracefully without crashing.
6. Add English and French strings through the existing translation system.
7. Keep the dialog keyboard accessible, responsive, and compatible with night
   mode and custom colours. Do not add dependencies, accounts, or APIs.

## Acceptance checks

- Each saved review has a working delete action.
- Sample reviews cannot be deleted.
- Deleting the last saved review shows the empty state.
- Deletion persists after reload.
- `npm run build` passes.

## Finishing

Move this ticket from `scripts/tickets/OpenCode/open/` to
`scripts/tickets/OpenCode/closed/` in the same commit as the implementation.
Commit and push `ai/queue`. Report changed files and validation status.
