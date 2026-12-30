git switch main && git pull
mkdir -p infra/agent
scp mini:about.py infra/agent/

cat > infra/agent/footer.py <<'EOF'
import json, os, pathlib, re, subprocess, urllib.request

os.chdir(pathlib.Path(__file__).resolve().parents[2])
def git(*a): subprocess.run(["git", *a], check=True)
git("switch", "main"); git("pull"); git("switch", "-C", "ai/footer")

prompt = """Write a React TypeScript file. Reply with code only.
It must start with: export default function Footer()
It returns a <footer> fixed to the bottom of the screen, using inline styles.
Left: the text © 2026 Sequoya. All rights reserved.
Right: an empty circle, 40px wide and high, with a border. No imports."""

for attempt in range(3):
    body = json.dumps({"messages": [{"role": "user", "content": prompt}], "max_tokens": 400}).encode()
    req = urllib.request.Request("http://127.0.0.1:8080/v1/chat/completions", body, {"Content-Type": "application/json"})
    text = json.load(urllib.request.urlopen(req, timeout=1800))["choices"][0]["message"]["content"]
    code = re.sub(r"^```.*$", "", text, flags=re.M).strip() + "\n"
    print(code)
    needed = ["©", "All rights reserved", "<footer", "</footer>", "borderRadius"]
    if code.startswith("export default function Footer") and all(n in code for n in needed) and "import " not in code:
        break
    print("Rejected, attempt", attempt + 1)
else:
    raise SystemExit("No usable output. Nothing committed.")

src = pathlib.Path("frontend/src")
(src / "Footer.tsx").write_text(code)
app = (src / "App.tsx").read_text()
if "<Footer />" not in app:
    assert "<About />" in app, "marker not found"
    app = "import Footer from './Footer'\n" + app.replace("<About />", "<About />\n        <Footer />")
    (src / "App.tsx").write_text(app)
git("add", "frontend/src/Footer.tsx", "frontend/src/App.tsx")
git("commit", "-m", "Add footer (local AI draft)")
git("push", "-f", "origin", "ai/footer")
EOF

printf '#!/bin/sh\ncd "$(dirname "$0")" && exec python3 "$1.py"\n' > infra/agent/run.sh
chmod +x infra/agent/run.sh
git add infra/agent && git commit -m "Add agent scripts" && git push