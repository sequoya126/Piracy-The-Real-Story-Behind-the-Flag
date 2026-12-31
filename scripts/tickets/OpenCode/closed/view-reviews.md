# Ticket: add the View Reviews popup

Work in `~/site/frontend/`.

## Branch

- Pull current `main`, then switch to or create `ai/queue`.
- Never commit directly to `main`.
- Do not merge or force-push.

## Goal

Create a `View Reviews` popup that displays a clear list of placeholder
reviews or locally saved reviews.

## Files

- New component: `frontend/src/ViewReviews.tsx`
- Existing integration: `frontend/src/Profile.tsx` or `App.tsx`
- Optional translations: `frontend/src/accessibility-essentials/translations.ts`

## Instructions

1. Reuse the existing native `<dialog>` popup pattern.
2. Show a heading and a list of at least two clearly labeled placeholder
   reviews.
3. If Add Review uses localStorage, read from the same key. Otherwise,
   keep the placeholder list only.
4. Include a close button.
5. Use semantic `<article>` or `<section>` elements for each review.
6. Include an empty state such as `No reviews yet.` if no reviews exist.
7. Keep text readable in narrow dialogs and on desktop.
8. Preserve custom background/text variables and accessibility behaviour.
9. Do not add a database, account system, API, or dependencies.

## Acceptance checks

- View Reviews opens and closes with mouse and keyboard.
- Placeholder or saved reviews are readable.
- Empty state can be shown or reasoned through.
- Dialog is responsive and night-mode compatible.
- `npm run build` passes.

## Finishing

Commit reviewable files and push `ai/queue`. Report whether placeholder or
localStorage reviews were used.
