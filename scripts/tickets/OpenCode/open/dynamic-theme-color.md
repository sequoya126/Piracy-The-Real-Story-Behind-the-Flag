# Ticket: sync theme-color meta tag with accessibility colours

Work in `~/site/frontend/`.

## Branch

- Pull current `main`, then switch to or create `ai/queue`.
- Never commit directly to `main`.
- Do not merge or force-push.

## Goal

Keep the browser's `theme-color` meta tag aligned with the page's current
effective background colour as night mode and custom colours change.

## Files

- `frontend/src/accessibility-essentials/AccessibilityProvider.tsx`
- Optional fallback update in `frontend/index.html`

## Instructions

1. Keep the existing `<meta name="theme-color">` tag in `index.html` as the
   initial fallback.
2. In the existing provider effect that sets `--accessibility-bg`, update that
   same meta tag's `content` to the current effective background colour.
3. Do not create duplicate meta tags.
4. The value must update on initial render, night-mode toggle, custom
   background colour changes, and colour reset.
5. Do not add dependencies or change existing storage keys, contrast checks, or
   language handling.

## Acceptance checks

- In light mode the meta value matches the light background.
- In night mode the meta value matches the dark background.
- Choosing or resetting custom colours updates the meta value immediately.
- Only one `theme-color` meta tag exists.
- `npm run build` passes.

## Finishing

Move this ticket from `scripts/tickets/OpenCode/open/` to
`scripts/tickets/OpenCode/closed/` in the same commit as the implementation.
Commit and push `ai/queue`. Report changed files and validation status.
