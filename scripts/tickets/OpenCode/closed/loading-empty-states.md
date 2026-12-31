# Ticket: add simple loading and empty states

Work in `~/site/frontend/`.

## Branch

- Pull current `main`, then switch to or create `ai/queue`.
- Never commit directly to `main`.
- Do not merge or force-push.

## Goal

Add friendly placeholder states for features that do not yet have real data.
This task must use existing React patterns and no external state library.

## Candidate locations

- View Reviews popup
- Image gallery
- Future content sections
- Any list or card section that can legitimately have no items

## Instructions

1. Choose one or two clearly limited areas rather than redesigning every
   page section.
2. Add a loading state only where asynchronous loading can be represented;
   otherwise use a neutral placeholder state.
3. Add empty states with clear text such as:
   - `No reviews yet.`
   - `No images available.`
   - `Content coming soon.`
4. Use semantic text and accessible status/empty messaging where appropriate.
5. Keep the states visible in light and night modes.
6. If translated, add the strings to the existing accessibility translations.
7. Do not add fake network delays or loading libraries.
8. Do not add dependencies.

## Acceptance checks

- Empty state text is visible and friendly.
- Loading text, if any, has a reasonable accessible label or role.
- States do not shift or overflow mobile dialogs.
- Existing content remains unchanged except for the selected placeholder
  area.
- `npm run build` passes.

## Finishing

Commit and push `ai/queue`. Report which components received loading or
empty states and whether the states are static or data-driven.
