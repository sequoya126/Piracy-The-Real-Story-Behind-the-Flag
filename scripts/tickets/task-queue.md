git switch main && git pull
mkdir -p scripts/tickets
cat > scripts/tickets/task-queue.md <<'EOF'
# Ticket: generic task queue for the Mac Mini

Create a generic task queue that runs on my Mac Mini (ssh alias "mini",
repo at ~/site) and uses the llama-server at 127.0.0.1:8080 there
(gemma 3 1B, weak and slow).

## Files
- scripts/queue.py: runs tasks one at a time, finishing each before the next.
- scripts/queue/NN-name.json: one file per task (prompt, expected output
  format, validation rules, files it may change).

## Rules
- Start from an up-to-date main and work on one branch, ai/queue.
- Ask the model only for small structured output (such as JSON with
  colours or labels). The script inserts it into code you write and test.
- Validate output, retry up to 3 times, then skip that task and restore
  any changed files.
- One commit per successful task, staging only that task's files.
- Log to ~/queue.log, outside the repo. Print a pass/fail summary.
- The queue script must never commit to main, merge or force-push.
  Python standard library only.

## Tasks
1. Colours: replace the mustard yellow theme. The model picks background,
   text and accent hex values; reject any with contrast below 4.5:1.
   Keep night mode and custom colours working.
2. Navbar: logo, about, CTA, more, profile. Placeholder text, no links.
   "About" opens the existing About popup. Works on narrow screens.
3. Choose one small, low-risk task yourself and explain why.

## Finishing
Commit and push the queue scripts to main only after showing me and
getting approval. Then give me the one command to start the queue.
Do not run it yourself.
EOF
git add scripts/tickets/task-queue.md
git commit -m "Add task queue ticket"
git push