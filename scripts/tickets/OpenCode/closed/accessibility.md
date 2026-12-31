git switch main && git pull
cat > scripts/tickets/accessibility.md <<'EOF'
# Ticket: accessibility essentials (React + TypeScript, in frontend/)

Work on a new branch, feature/accessibility. No new dependencies.
Put new code in frontend/src/accessibility-essentials/.

Build:
1. A night mode switch, visible on every page.
2. On hover OR keyboard focus of the switch (and tap on touch screens),
   show two small buttons:
   - Colours: pick custom background and text colours, with a reset.
     Warn if the contrast is below 4.5:1.
   - Language: EN | FR, with the active language in bold.
3. Translate all visible text and aria-labels, including App, About and
   Footer. Set the page's lang attribute. If there is no Footer, create one:
   "© 2026 Sequoya. All rights reserved." left, empty circle right.
4. Remember choices in localStorage.
5. Add overview.md in the new folder: bullet points listing each feature
   and which files it is in.

Commits: one commit per file created or changed, with a clear message.
Order them by dependency so the build does not break part way.

Run npm run build when done. Do not merge or push.
List the French strings for me to review.
EOF
git add scripts/tickets/accessibility.md
git commit -m "Add accessibility ticket" && git push
opencode