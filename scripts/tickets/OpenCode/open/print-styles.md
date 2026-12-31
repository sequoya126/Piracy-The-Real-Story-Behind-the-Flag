# Ticket: add print-friendly styles

Work in `~/site/frontend/`.

## Branch

- Pull current `main`, then switch to or create `ai/queue`.
- Never commit directly to `main`.
- Do not merge or force-push.

## Goal

Make the page readable when printed by hiding fixed interface elements and
letting the main content use the full printed page.

## Files

- `frontend/src/page.css`
- Optional small className additions in `frontend/src/App.tsx`,
  `frontend/src/Navbar.tsx`, or
  `frontend/src/accessibility-essentials/AccessibilityControls.tsx`
- Optional print rules in `frontend/src/scrollbar.css`

## Instructions

1. Add `@media print` rules using existing stylesheets and no dependencies.
2. Hide fixed interface elements when printing: navbar, footer, accessibility
   controls, opening overlay, scroll progress line, and scroll indicator. Add
   class names only where needed to target them reliably.
3. Let the main content use the available printed width and use readable
   light-background/dark-text printing colours.
4. Avoid page breaks inside content sections, gallery items, and review
   articles where practical.
5. Keep all normal screen styles unchanged and preserve existing accessibility
   variables outside print.
6. Do not redesign the page or add libraries.

## Acceptance checks

- Print preview does not show fixed navigation, footer, controls, overlay, or
  scroll indicators.
- Content is readable and not covered by fixed elements.
- Screen layouts are unchanged.
- `npm run build` passes.

## Finishing

Move this ticket from `scripts/tickets/OpenCode/open/` to
`scripts/tickets/OpenCode/closed/` in the same commit as the implementation.
Commit and push `ai/queue`. Report changed files and validation status.
