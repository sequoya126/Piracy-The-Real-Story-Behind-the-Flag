# Ticket: add a reusable image gallery section

Work in `~/site/frontend/`.

## Branch

- Pull current `main`, then switch to or create `ai/queue`.
- Never commit directly to `main`.
- Do not merge or force-push.

## Goal

Add a simple reusable image gallery below the hero and heading. Use existing
source images where possible and prepare a layout for future content.

## Files

- `frontend/src/App.tsx`
- New component: `frontend/src/ImageGallery.tsx`
- Optional styles: `frontend/src/page.css`
- Available images: `frontend/public/images/` and `sources/images/`

## Instructions

1. Create a small gallery component that accepts an array of image objects
   or contains a clearly marked small placeholder list.
2. Use existing project image files before inventing external image URLs.
3. Add descriptive alt text for every image.
4. Display 1 column on narrow phones, 2 columns on tablets, and 3 columns
   on desktop.
5. Use `object-fit: cover` and a consistent aspect ratio.
6. Do not require a lightbox, carousel, animation library, or API.
7. Keep the gallery within the existing content width and custom colour
   variables.
8. Add no new dependencies.

## Acceptance checks

- Gallery appears below the main heading/placeholder content.
- It does not overflow or create horizontal scrolling.
- Images have meaningful alt text.
- Layout is clear at 320px, 768px, and 1024px widths.
- `npm run build` passes.

## Finishing

Commit and push `ai/queue`. Report which source images were used and whether
the component accepts reusable image data.
