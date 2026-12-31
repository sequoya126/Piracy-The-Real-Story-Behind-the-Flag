# Ticket: add an animated right-side scrollbar (React + TypeScript, in frontend/)

Work on the Mac Mini repository at `~/site`. Start from an up-to-date
`main`, switch to or create the automation branch `ai/queue`, and keep
all work on that branch. Never commit directly to `main`. Make one small,
reviewable commit per file created or changed, unless that is not practical.
Push `ai/queue` to GitHub after each successful task or after the complete
reviewable set. Do not merge or force-push it.

## Goal

Add a clearly visible custom scrollbar on the right side of the page. It
must track vertical page scrolling and use a simple, polished,
generic-premade-style animation. The scrollbar may remain subtle until
hover or active scrolling, but it must still communicate that the page
continues downward.

## Files

- Main page: `frontend/src/App.tsx`
- Optional scrollbar styles: `frontend/src/scrollbar.css`
- Optional small component: `frontend/src/scrollbar/ScrollIndicator.tsx`
- Existing accessibility components may be updated only if they need
  repositioning or contrast adjustments.

## Instructions

1. Start from an up-to-date `main` branch, then switch to or create
   `ai/queue` using the same remote-branch procedure as the other tickets.
   Pull it so the initial-page work is present. If that work is not in
   `ai/queue` yet, stop and report it rather than recreating or overwriting
   the change.
2. Build for the real document scroll position. Do not invent fake
   overflow or move the page into a nested fixed-height container.
3. Prefer a native-feeling scrollbar implementation:
   - for Chromium/Safari, style `::-webkit-scrollbar` and
     `::-webkit-scrollbar-thumb`;
   - for Firefox, use `scrollbar-color` and `scrollbar-width`;
   - retain keyboard and mouse usability;
   - do not hide or disable the browser scrollbar.
4. Add a small progress animation that follows the page's scroll position:
   - a thin fixed vertical track on the right;
   - a thumb whose height or transform is proportional to scroll progress;
   - smooth opacity or colour transitions while scrolling;
   - a short CSS or JavaScript reveal animation when the page loads.
5. Use the existing custom colours and accessibility variables. The track
   and thumb must remain visible in both light and night mode and must not
   cover focused controls or the accessibility controls.
6. Use no new dependencies. Use React hooks and CSS only.
7. Support:
   - desktop mouse scrolling;
   - touch scrolling;
   - narrow screens;
   - reduced-motion mode;
   - long pages and short pages;
   - dynamic content heights.
8. On an empty or short page, hide or reduce the progress indicator rather
   than showing misleading progress. Recalculate on resize and after
   layout/content changes.
9. Add `aria-hidden="true"` to any decorative indicator. Do not add an
   extra keyboard tab stop.
10. Keep the existing opening flag fixed above the page content and do not
    interfere with it. The indicator may appear only after scrolling is
    available or once `phase === 'done'`.

## Visual behaviour

Use a restrained generic premade animation: a 4–8px pill-shaped thumb,
muted at rest, brighter on hover or scrolling, with a short fade/slide-in.
The user does not need to drag the thumb; it is a visual indicator and the
native scrollbar remains interactive.

## Acceptance checks

- A scrollbar is visible on the right on desktop and suitable for mobile.
- The indicator moves consistently with document scroll position.
- It responds to resizing and changing content height.
- It does not cover the footer, accessibility controls, or page controls.
- Light, night, and reduced-motion states remain usable.
- Native page scrolling and the opening overlay remain intact.
- `npm run build` passes in `frontend/`.

## Finishing

Do not merge `ai/queue` into `main` and do not force-push. Commit each
completed file with a clear message, then push the branch with
`git push -u origin ai/queue` if it has no upstream. Leave the completed
work on `ai/queue` and report:
- branch and commit names;
- files changed;
- whether `npm run build` passed; and
- any content or layout choice you could not verify.
