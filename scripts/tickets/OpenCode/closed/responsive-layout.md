# Ticket: make the website work across all devices

Work in `~/site/frontend/`. This is a small, focused UI task.

## Branch

- Pull current `main`, then switch to or create `ai/queue`.
- Never commit directly to `main`.
- Do not merge or force-push.

## Goal

Verify and improve the existing React page so it works on phones,
tablets, and desktop computers without hiding content or creating horizontal
scrolling.

## Scope

Primary files:
- `frontend/src/App.tsx`
- `frontend/src/page.css`
- `frontend/src/Navbar.tsx`
- `frontend/src/About.tsx`
- `frontend/src/accessibility-essentials/`

Make the smallest CSS and JSX changes needed. Do not redesign the site.

## Instructions

1. Inspect fixed widths, 100vh layouts, navigation, dialogs, and footer
   positioning.
2. Add responsive CSS using existing variables and media queries if needed.
3. Keep the opening overlay usable on small screens.
4. Keep the navbar usable when items wrap; do not add dependencies or a
   mobile framework.
5. Make dialogs, controls, text, images, and footer fit narrow screens.
6. Prevent horizontal overflow at 320px, 768px, and 1024px widths.
7. Preserve accessibility, night mode, custom colours, and reduced motion.
8. If local browser tools are unavailable, describe the widths tested and
   use TypeScript/build validation.

## Acceptance checks

- No horizontal page overflow at mobile, tablet, or desktop sizes.
- Content remains readable and controls remain reachable.
- Navbar and About dialog work on narrow screens.
- Hero image remains a partial-page introduction rather than an oversized
  or cropped unusable area.
- Existing Footer and accessibility controls remain visible.
- `npm run build` passes.

## Finishing

Commit reviewable changes with clear messages and push `ai/queue` to GitHub.
Do not add dependencies.
