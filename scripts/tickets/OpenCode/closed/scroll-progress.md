# Ticket: add a simple scroll progress indicator

Work in `~/site/frontend/`.

## Branch

- Pull current `main`, then switch to or create `ai/queue`.
- Never commit directly to `main`.
- Do not merge or force-push.

## Goal

Add a small, restrained indicator showing how far the visitor has scrolled
through the main document.

## Existing files

- `frontend/src/scrollbar/ScrollIndicator.tsx`
- `frontend/src/App.tsx`
- Existing custom colour variables

## Instructions

1. Inspect the existing `ScrollIndicator` implementation.
2. Add or refine a thin fixed progress line or circle on the right or top.
3. Calculate progress from actual document scroll position:
   `window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)`.
4. Update on scroll and resize.
5. Hide or minimize the indicator when the page cannot scroll.
6. Respect `prefers-reduced-motion` and avoid continuous expensive work.
7. Keep the indicator decorative and add `aria-hidden="true"`.
8. Do not obstruct accessibility controls, footer, or navbar.
9. Do not add dependencies.

## Acceptance checks

- Progress starts near zero at the top and reaches complete at the bottom.
- It responds immediately to normal scrolling.
- It recalculates after resizing or content changes.
- Night mode and custom colours remain readable.
- It has no keyboard tab stop and does not hide native scrolling.
- `npm run build` passes.

## Finishing

Commit and push `ai/queue`. Report the indicator position and whether it is
line, circle, or both.
