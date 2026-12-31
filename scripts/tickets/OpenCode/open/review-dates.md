# Ticket: show saved review dates

Work in `~/site/frontend/`.

## Branch

- Pull current `main`, then switch to or create `ai/queue`.
- Never commit directly to `main`.
- Do not merge or force-push.

## Goal

Show when each locally saved review was created, formatted for the active
language, while remaining compatible with reviews saved before this change.

## Files

- `frontend/src/reviewStore.ts`
- `frontend/src/ViewReviews.tsx`
- `frontend/src/accessibility-essentials/translations.ts`

## Instructions

1. Add an optional `createdAt` ISO date string to the `Review` type.
2. Set `createdAt` in `saveReview` when a new review is saved.
3. Keep existing saved reviews without `createdAt` valid and display them
   without a date instead of dropping or crashing.
4. In `ViewReviews.tsx`, show a formatted date on saved reviews when the date is
   valid, using `en-GB` for English and `fr-FR` for French.
5. Sample reviews should not show a date unless clearly marked as sample data.
6. Add any new labels or fallbacks to translations in English and French.
7. Do not change the existing localStorage key or add dependencies.

## Acceptance checks

- A newly saved review shows a readable localized date.
- Switching EN/FR updates the date formatting.
- Older saved reviews without a date still render.
- Invalid or missing dates do not crash the popup.
- `npm run build` passes.

## Finishing

Move this ticket from `scripts/tickets/OpenCode/open/` to
`scripts/tickets/OpenCode/closed/` in the same commit as the implementation.
Commit and push `ai/queue`. Report changed files and validation status.
