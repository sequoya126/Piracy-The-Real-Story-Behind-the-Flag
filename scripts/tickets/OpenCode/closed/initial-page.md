# Ticket: add the initial pirate page hook (React + TypeScript, in frontend/)

Work on the Mac Mini repository at `~/site`. Start from an up-to-date
`main`, switch to or create the automation branch `ai/queue`, and keep
all work on that branch. Never commit directly to `main`. Make one small,
reviewable commit per file created or changed, unless that is not practical.
Push `ai/queue` to GitHub after each successful task or after the complete
reviewable set. Do not merge or force-push it.

## Goal

Make `sources/images/TheTurthAboutPirates_IMG.jpeg` the first visual
hook at the top of the main page. The image should invite the visitor
into the site, but it should not cover or replace the whole page. The
rest of the content should remain visible below it and the page should
scroll down normally.

## Files

- Source image: `sources/images/TheTurthAboutPirates_IMG.jpeg`
- Main page: `frontend/src/App.tsx`
- Optional copied asset: `frontend/public/images/TheTurthAboutPirates_IMG.jpeg`
- Optional shared styles: create or update a small CSS file only if it
  makes the layout clearer.

## Instructions

1. Start from an up-to-date `main` branch. Then run:
   `git switch ai/queue` if it exists locally, or
   `git switch -c ai/queue origin/ai/queue` if it exists remotely, or
   `git switch -c ai/queue` if it does not exist yet. Confirm that
   `sources/images/TheTurthAboutPirates_IMG.jpeg` exists.
2. Place the main page's first visible content into a dedicated hero
   section immediately after the opening overlay has finished. Keep the
   existing pirate-flag opening animation and opening button unchanged.
3. Use the image as the hero visual. It must be in the very top region
   of the page, before the heading and normal page content.
4. Copy or expose the image to Vite safely. Prefer copying it to
   `frontend/public/images/` and referencing
   `/images/TheTurthAboutPirates_IMG.jpeg`, unless the existing project
   convention shows another asset location. Do not edit or rename the
   source image.
5. Show the image as a prominent but incomplete viewport hook, not a
   full-screen takeover. A hero around 60–75vh is appropriate; leave
   enough of the heading or following content visible below on desktop
   and mobile. Add `object-fit: cover`, rounded or editorial framing only
   if it fits the existing style, and a restrained fallback background.
6. Put the heading `Piracy: The Real Story Behind the Flag` below or over
   the hero image, without obscuring more than necessary. Keep the existing
   accessibility translation for the heading and visible text through
   `useAccessibility()`.
7. The main page must become a normal vertically scrollable page:
   - replace fixed/viewport-only page centering with a document layout;
   - keep the opening flag as a fixed overlay while it is visible;
   - after it leaves, content below the hook must be reachable by scrolling;
   - preserve the existing custom background and text colour variables.
8. Add meaningful alt text for the image, such as
   `Historical image illustrating the truth about pirates`. Keep the text
   in the existing translation system if `translations.ts` is used for
   visible copy and accessibility labels.
9. Maintain accessibility: keyboard focus, reduced-motion, mobile sizing,
   and the existing About, Footer, night mode, and accessibility controls.
10. Do not remove or rewrite the existing flag animation unless it directly
    conflicts with scrolling after `phase === 'done'`.

## Acceptance checks

- The image is the first large visual in the main page after the opening
  animation.
- The image does not cover the full page or prevent scrolling.
- The page can scroll down through the heading and placeholder content.
- The source image has not been changed or moved.
- Desktop and narrow mobile layouts both show the hero and subsequent content.
- Existing About, Footer, accessibility controls, night mode, and custom
  colours still work.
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
