# Ticket: add future content section placeholders

Work in `~/site/frontend/`.

## Branch

- Pull current `main`, then switch to or create `ai/queue`.
- Never commit directly to `main`.
- Do not merge or force-push.

## Goal

Create clearly identified placeholder sections for future website content.
The page should look intentionally structured, not contain invented article
text.

## Required sections

- History
- Myths
- Ships
- Routes
- Sources

## Files

- `frontend/src/App.tsx`
- Optional new component: `frontend/src/ContentSection.tsx`
- Optional translations: `frontend/src/accessibility-essentials/translations.ts`
- Optional styles: `frontend/src/page.css`

## Instructions

1. Place the sections below the heading and existing page content.
2. Create each section with a heading and a short neutral placeholder such
   as `Content coming soon.`
3. Add stable IDs for navbar and future anchor links:
   `history`, `myths`, `ships`, `routes`, and `sources`.
4. Use semantic `<section>` and heading elements.
5. Keep spacing generous and consistent with the existing editorial style.
6. Add translated visible strings through `translations.ts` if it is practical.
7. Do not write full historical claims, invent sources, or copy external text.
8. Do not add dependencies.

## Acceptance checks

- All five sections appear in a logical order.
- Each section has a unique heading and ID.
- Placeholder text is clear and not presented as final content.
- Sections are responsive and fit mobile/desktop layouts.
- `npm run build` passes.

## Finishing

Commit and push `ai/queue`. Report exact section names and whether anchor IDs
were added.
