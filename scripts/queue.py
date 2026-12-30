#!/usr/bin/env python3
"""Generic sequential task queue for the Mac Mini.

Run from the repository root on the Mac Mini:
    python3 scripts/queue.py

Reads scripts/queue/*.json in filename order. For each task it asks the
local llama-server for a small JSON object, validates it, applies it with
a task-specific editor, runs `npm run build` in frontend/, and makes one
commit containing only that task's allowed files. Invalid output is
retried up to three times, then the task is skipped and changed files are
restored. Details are logged to ~/queue.log (outside the repository).
"""

from __future__ import annotations

import html
import json
import logging
import os
import re
import subprocess
import sys
import urllib.error
import urllib.request
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parents[1]
TASKS_DIR = Path(__file__).resolve().parent / "queue"
LOG_PATH = Path.home() / "queue.log"
MODEL_URL = os.environ.get(
    "QUEUE_MODEL_URL", "http://127.0.0.1:8080/v1/chat/completions"
)
MODEL_TIMEOUT = int(os.environ.get("QUEUE_MODEL_TIMEOUT", "600"))
BRANCH = "ai/queue"
MAX_ATTEMPTS = 3

log = logging.getLogger("queue")


class TaskError(Exception):
    """Raised when a model output or task application is invalid."""


def setup_logging() -> None:
    LOG_PATH.parent.mkdir(parents=True, exist_ok=True)
    logging.basicConfig(
        filename=str(LOG_PATH),
        level=logging.INFO,
        format="%(asctime)s %(levelname)s %(message)s",
        encoding="utf-8",
        force=True,
    )


def run_command(
    args: list[str], cwd: Path = REPO_ROOT, check: bool = True
) -> subprocess.CompletedProcess[str]:
    try:
        result = subprocess.run(
            args,
            cwd=str(cwd),
            text=True,
            capture_output=True,
        )
    except FileNotFoundError as exc:
        raise TaskError(f"Required command not found: {args[0]}") from exc

    if check and result.returncode != 0:
        raise TaskError(
            f"Command failed ({result.returncode}): {' '.join(args)}\n"
            f"{result.stdout}\n{result.stderr}"
        )
    return result


def git(*args: str, check: bool = True) -> subprocess.CompletedProcess[str]:
    return run_command(["git", *args], cwd=REPO_ROOT, check=check)


def git_output(*args: str) -> str:
    return git(*args).stdout.strip()


def ensure_branch() -> None:
    tracked_changes = git_output(
        "status", "--porcelain", "--untracked-files=no"
    )
    if tracked_changes:
        raise TaskError(
            "Working tree has uncommitted tracked changes; "
            "commit or stash them before starting the queue."
        )

    branch = git_output("rev-parse", "--abbrev-ref", "HEAD")
    if branch == BRANCH:
        log.info("Using existing branch %s", BRANCH)
        return
    if branch != "main":
        raise TaskError(
            f"Refusing to run on branch {branch!r}; "
            f"switch to main or {BRANCH}."
        )

    exists = git(
        "show-ref", "--verify", "--quiet", f"refs/heads/{BRANCH}", check=False
    )
    if exists.returncode == 0:
        git("switch", BRANCH)
    else:
        git("switch", "-c", BRANCH)
    log.info("Switched to branch %s", BRANCH)


def load_tasks() -> list[dict[str, object]]:
    if not TASKS_DIR.is_dir():
        raise TaskError(f"Task directory not found: {TASKS_DIR}")

    required = (
        "id",
        "type",
        "title",
        "commit_message",
        "prompt",
        "output_format",
        "validation",
        "allowed_files",
    )
    tasks: list[dict[str, object]] = []
    for path in sorted(TASKS_DIR.glob("*.json")):
        try:
            task = json.loads(path.read_text(encoding="utf-8"))
        except (OSError, json.JSONDecodeError) as exc:
            raise TaskError(f"Could not read task {path.name}: {exc}") from exc
        if not isinstance(task, dict):
            raise TaskError(f"Task {path.name} must be a JSON object")
        missing = [key for key in required if key not in task]
        if missing:
            raise TaskError(f"Task {path.name} is missing: {', '.join(missing)}")
        if not isinstance(task["allowed_files"], list) or not task["allowed_files"]:
            raise TaskError(f"Task {path.name} needs a non-empty allowed_files list")
        task["_source"] = path.name
        tasks.append(task)

    if not tasks:
        raise TaskError(f"No task JSON files found in {TASKS_DIR}")
    return tasks


def task_already_committed(task: dict[str, object]) -> bool:
    messages = git_output("log", "--format=%s").splitlines()
    return str(task["commit_message"]) in messages


def ask_model(task: dict[str, object], feedback: str | None = None) -> str:
    user_prompt = str(task["prompt"])
    output_format = task["output_format"]
    if isinstance(output_format, dict) and "example" in output_format:
        example = json.dumps(output_format["example"], ensure_ascii=False)
        user_prompt += f"\n\nExample JSON shape: {example}"
    if feedback:
        user_prompt += (
            f"\n\nYour previous output was rejected: {feedback}\n"
            "Return a corrected JSON object only."
        )

    payload: dict[str, object] = {
        "messages": [
            {
                "role": "system",
                "content": (
                    "You return only one valid JSON object and nothing else. "
                    "No markdown, no explanation."
                ),
            },
            {"role": "user", "content": user_prompt},
        ],
        "temperature": 0.2,
        "max_tokens": int(task.get("max_tokens", 300)),
        "stream": False,
    }
    model = os.environ.get("QUEUE_MODEL")
    if model:
        payload["model"] = model

    request = urllib.request.Request(
        MODEL_URL,
        data=json.dumps(payload).encode("utf-8"),
        headers={"Content-Type": "application/json"},
        method="POST",
    )
    try:
        with urllib.request.urlopen(request, timeout=MODEL_TIMEOUT) as response:
            body = json.loads(response.read().decode("utf-8"))
    except (urllib.error.URLError, TimeoutError, OSError, json.JSONDecodeError) as exc:
        raise TaskError(f"Model request failed: {exc}") from exc

    try:
        content = body["choices"][0]["message"]["content"]
    except (KeyError, IndexError, TypeError) as exc:
        raise TaskError("Model response did not contain message content") from exc
    if not isinstance(content, str) or not content.strip():
        raise TaskError("Model returned empty content")
    return content


def parse_json_response(raw: str) -> object:
    text = raw.strip()
    fenced = re.search(r"```(?:json)?\s*(.*?)```", text, flags=re.S | re.I)
    if fenced:
        text = fenced.group(1).strip()
    try:
        return json.loads(text)
    except json.JSONDecodeError:
        start = text.find("{")
        end = text.rfind("}")
        if start != -1 and end > start:
            try:
                return json.loads(text[start : end + 1])
            except json.JSONDecodeError:
                pass
    raise TaskError("Model did not return valid JSON")


HEX_RE = re.compile(r"^#([0-9a-fA-F]{6})$")


def contrast_ratio(first: str, second: str) -> float:
    def luminance(colour: str) -> float:
        match = HEX_RE.match(colour)
        if not match:
            raise TaskError(f"Invalid hex colour: {colour!r}")
        value = match.group(1)
        channels = [int(value[i : i + 2], 16) / 255 for i in (0, 2, 4)]

        def linear(channel: float) -> float:
            if channel <= 0.03928:
                return channel / 12.92
            return ((channel + 0.055) / 1.055) ** 2.4

        red, green, blue = (linear(channel) for channel in channels)
        return 0.2126 * red + 0.7152 * green + 0.0722 * blue

    one = luminance(first)
    two = luminance(second)
    lighter, darker = max(one, two), min(one, two)
    return (lighter + 0.05) / (darker + 0.05)


def validate_colours(
    data: dict[str, object], rules: dict[str, object]
) -> dict[str, str]:
    expected = set(rules.get("exact_keys", ["background", "text", "accent"]))
    if set(data.keys()) != expected:
        raise TaskError(
            f"Expected exactly keys {sorted(expected)}, got {sorted(data.keys())}"
        )
    pattern = str(rules.get("hex_pattern", "^#[0-9a-fA-F]{6}$"))
    forbidden = rules.get("forbidden_values", {})
    colours: dict[str, str] = {}
    for key in expected:
        value = data[key]
        if not isinstance(value, str) or not re.fullmatch(pattern, value.strip()):
            raise TaskError(f"{key} must be a 6-digit hex colour like #1a2b3c")
        colour = value.strip().lower()
        if isinstance(forbidden, dict) and colour in {
            str(item).lower() for item in forbidden.get(key, [])
        }:
            raise TaskError(f"{key} must not reuse the old mustard theme colour")
        colours[key] = colour

    minimum = float(rules.get("min_contrast", 4.5))
    pairs = rules.get(
        "contrast_pairs", [["background", "text"], ["background", "accent"]]
    )
    if not isinstance(pairs, list):
        raise TaskError("contrast_pairs must be a list")
    for pair in pairs:
        if not isinstance(pair, list) or len(pair) != 2:
            raise TaskError("Invalid contrast pair in task rules")
        first, second = str(pair[0]), str(pair[1])
        ratio = contrast_ratio(colours[first], colours[second])
        log.info("Contrast %s/%s = %.2f:1", first, second, ratio)
        if ratio < minimum:
            raise TaskError(
                f"Contrast between {first} and {second} is "
                f"{ratio:.2f}:1, below {minimum}:1"
            )
    return colours


def validate_labels(
    data: dict[str, object], rules: dict[str, object]
) -> dict[str, str]:
    expected = list(rules.get("exact_keys", []))
    if set(data.keys()) != set(expected):
        raise TaskError(
            f"Expected exactly keys {sorted(expected)}, got {sorted(data.keys())}"
        )
    max_length = int(rules.get("max_length", 30))
    required = rules.get("required_exact", {})
    labels: dict[str, str] = {}
    for key in expected:
        value = data[key]
        if not isinstance(value, str):
            raise TaskError(f"{key} must be a string")
        text = value.strip()
        if not text or len(text) > max_length:
            raise TaskError(f"{key} must be 1 to {max_length} characters")
        if any(ord(char) < 32 or char in "<>" for char in text):
            raise TaskError(f"{key} contains forbidden characters")
        labels[key] = text
    if isinstance(required, dict):
        for key, expected_value in required.items():
            needed = str(expected_value)
            if labels.get(str(key), "").lower() != needed.lower():
                raise TaskError(f"{key} must be exactly {needed!r}")
            labels[str(key)] = needed
    return labels


def validate_description(
    data: dict[str, object], rules: dict[str, object]
) -> dict[str, str]:
    expected = set(rules.get("exact_keys", ["description"]))
    if set(data.keys()) != expected:
        raise TaskError(
            f"Expected exactly keys {sorted(expected)}, got {sorted(data.keys())}"
        )
    value = data[next(iter(expected))]
    if not isinstance(value, str):
        raise TaskError("description must be a string")
    text = value.strip()
    minimum = int(rules.get("min_length", 40))
    maximum = int(rules.get("max_length", 160))
    if not minimum <= len(text) <= maximum:
        raise TaskError(
            f"description must be {minimum} to {maximum} characters (got {len(text)})"
        )
    forbidden = set(str(rules.get("forbidden_chars", '<>"\n\r\t')))
    if any(char in forbidden or ord(char) < 32 for char in text):
        raise TaskError("description contains forbidden characters")
    return {"description": text}


VALIDATORS = {
    "colours": validate_colours,
    "navbar": validate_labels,
    "meta_description": validate_description,
}


def validate_output(task: dict[str, object], data: object) -> dict[str, str]:
    if not isinstance(data, dict):
        raise TaskError("Model output must be a JSON object")
    validator = VALIDATORS.get(str(task["type"]))
    if validator is None:
        raise TaskError(f"No validator registered for type {task['type']!r}")
    rules = task["validation"]
    if not isinstance(rules, dict):
        raise TaskError("Task validation rules must be a JSON object")
    return validator(data, rules)


def read_text(relative_path: str) -> str:
    return (REPO_ROOT / relative_path).read_text(encoding="utf-8")


def write_if_changed(
    relative_path: str, new_text: str, changed: list[str]
) -> None:
    path = REPO_ROOT / relative_path
    old_text = path.read_text(encoding="utf-8") if path.exists() else None
    if old_text == new_text:
        return
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(new_text, encoding="utf-8")
    changed.append(relative_path)


def snapshot_files(relative_paths: list[str]) -> dict[str, bytes | None]:
    snapshot: dict[str, bytes | None] = {}
    for relative_path in relative_paths:
        path = REPO_ROOT / relative_path
        snapshot[relative_path] = path.read_bytes() if path.exists() else None
    return snapshot


def restore_files(snapshot: dict[str, bytes | None]) -> None:
    for relative_path, content in snapshot.items():
        path = REPO_ROOT / relative_path
        if content is None:
            if path.exists():
                path.unlink()
        else:
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_bytes(content)


def apply_colours(data: dict[str, str]) -> list[str]:
    background = data["background"]
    text = data["text"]
    accent = data["accent"]
    changed: list[str] = []

    app_path = "frontend/src/App.tsx"
    app = read_text(app_path)
    original_app = app
    if "var(--accessibility-bg," in app:
        app = re.sub(
            r"var\(--accessibility-bg, #[0-9a-fA-F]{3}(?:[0-9a-fA-F]{3})?\)",
            f"var(--accessibility-bg, {background})",
            app,
            count=1,
        )
        app = re.sub(
            r"var\(--accessibility-fg, #[0-9a-fA-F]{3}(?:[0-9a-fA-F]{3})?\)",
            f"var(--accessibility-fg, {text})",
            app,
            count=1,
        )
    else:
        app = re.sub(
            r"(?m)^(\s*background: ')#[0-9a-fA-F]{6}(')",
            lambda match: f"{match.group(1)}{background}{match.group(2)}",
            app,
            count=1,
        )
        app = re.sub(
            r"(?m)^(\s*color: ')#[0-9a-fA-F]{6}(')",
            lambda match: f"{match.group(1)}{text}{match.group(2)}",
            app,
            count=1,
        )
    if app == original_app:
        raise TaskError("Could not find the page theme colours in App.tsx")
    write_if_changed(app_path, app, changed)

    index_path = "frontend/index.html"
    index = read_text(index_path)
    original_index = index
    index = re.sub(
        r'(<meta\s+name="theme-color"\s+content=")#[0-9a-fA-F]{6}(")',
        lambda match: f"{match.group(1)}{background}{match.group(2)}",
        index,
        count=1,
    )
    if index == original_index:
        raise TaskError("Could not find the theme-color meta tag in index.html")
    write_if_changed(index_path, index, changed)

    about_path = "frontend/src/About.tsx"
    about = read_text(about_path)
    original_about = about
    if "var(--accessibility-bg," in about:
        about = re.sub(
            r"var\(--accessibility-bg, #[0-9a-fA-F]{3}(?:[0-9a-fA-F]{3})?\)",
            f"var(--accessibility-bg, {background})",
            about,
        )
        about = re.sub(
            r"var\(--accessibility-fg, #[0-9a-fA-F]{3}(?:[0-9a-fA-F]{3})?\)",
            f"var(--accessibility-fg, {text})",
            about,
        )
    else:
        about = about.replace(
            "style={{ maxWidth: '32rem' }}",
            f"style={{{{ maxWidth: '32rem', background: '{background}', "
            f"color: '{text}' }}}}",
            1,
        )
    old_button = "style={{ fontSize: '2rem', padding: '1rem 3rem' }}"
    new_button = (
        "style={{ fontSize: '2rem', padding: '1rem 3rem', "
        f"color: 'var(--accessibility-accent, {accent})', "
        f"border: '2px solid var(--accessibility-accent, {accent})', "
        "background: 'transparent', cursor: 'pointer' }}"
    )
    if old_button in about:
        about = about.replace(old_button, new_button, 1)
    elif "var(--accessibility-accent," not in about:
        raise TaskError("Could not style the About button with the accent colour")
    if about == original_about:
        raise TaskError("Could not update the About dialog theme colours")
    write_if_changed(about_path, about, changed)

    provider_path = (
        "frontend/src/accessibility-essentials/AccessibilityProvider.tsx"
    )
    if (REPO_ROOT / provider_path).exists():
        provider = read_text(provider_path)
        original_provider = provider
        provider, count_bg = re.subn(
            r"const LIGHT_BACKGROUND = '#[0-9a-fA-F]{6}'",
            f"const LIGHT_BACKGROUND = '{background}'",
            provider,
            count=1,
        )
        provider, count_fg = re.subn(
            r"const LIGHT_TEXT = '#[0-9a-fA-F]{6}'",
            f"const LIGHT_TEXT = '{text}'",
            provider,
            count=1,
        )
        if count_bg != 1 or count_fg != 1:
            raise TaskError(
                "Could not find the light theme constants in AccessibilityProvider.tsx"
            )
        if re.search(r"const LIGHT_ACCENT = '#[0-9a-fA-F]{6}'", provider):
            provider = re.sub(
                r"const LIGHT_ACCENT = '#[0-9a-fA-F]{6}'",
                f"const LIGHT_ACCENT = '{accent}'",
                provider,
                count=1,
            )
        else:
            provider, count_accent = re.subn(
                r"(const LIGHT_TEXT = '#[0-9a-fA-F]{6}'\n)",
                lambda match: match.group(1)
                + f"const LIGHT_ACCENT = '{accent}'\n",
                provider,
                count=1,
            )
            if count_accent != 1:
                raise TaskError("Could not add the light accent constant")

        accent_line = (
            "    root.style.setProperty('--accessibility-accent', "
            "nightMode ? DARK_TEXT : LIGHT_ACCENT)"
        )
        if "--accessibility-accent" in provider:
            provider = re.sub(
                r"(?m)^[ \t]*root\.style\.setProperty\('--accessibility-accent'[^\n]*\n",
                accent_line + "\n",
                provider,
                count=1,
            )
        else:
            provider, count_effect = re.subn(
                r"(root\.style\.setProperty\('--accessibility-fg', effectiveText\)\n)",
                lambda match: match.group(1) + accent_line + "\n",
                provider,
                count=1,
            )
            if count_effect != 1:
                raise TaskError(
                    "Could not wire the accent CSS variable in AccessibilityProvider.tsx"
                )
        if provider != original_provider:
            write_if_changed(provider_path, provider, changed)

    return changed


NAVBAR_TEMPLATE = """import type { CSSProperties } from 'react'

const LABELS = {
  logo: %%LOGO%%,
  about: %%ABOUT%%,
  cta: %%CTA%%,
  more: %%MORE%%,
  profile: %%PROFILE%%,
}

const navStyle: CSSProperties = {
  position: 'fixed',
  top: 0,
  left: 0,
  right: 0,
  zIndex: 500,
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '0.5rem 1rem',
  padding: '0.75rem 1rem',
  boxSizing: 'border-box',
  background: 'var(--accessibility-bg, #fffaf0)',
  color: 'var(--accessibility-fg, #211a12)',
  borderBottom: '1px solid currentColor',
  fontFamily: 'Georgia, serif',
  fontSize: 'clamp(0.85rem, 2.5vw, 1rem)',
}

const itemsStyle: CSSProperties = {
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '0.5rem',
  flex: '1 1 auto',
}

const itemStyle: CSSProperties = {
  padding: '0.25rem 0.5rem',
  border: '1px solid transparent',
  whiteSpace: 'nowrap',
}

const buttonStyle: CSSProperties = {
  ...itemStyle,
  fontFamily: 'inherit',
  fontSize: 'inherit',
  color: 'inherit',
  background: 'transparent',
  border: '1px solid currentColor',
  borderRadius: '4px',
  cursor: 'pointer',
}

const ctaStyle: CSSProperties = {
  ...itemStyle,
  borderColor: 'var(--accessibility-accent, currentColor)',
  color: 'var(--accessibility-accent, currentColor)',
  borderRadius: '4px',
}

export default function Navbar({ onAbout }: { onAbout: () => void }) {
  return (
    <nav aria-label="Main navigation" style={navStyle}>
      <span style={{ fontWeight: 700, whiteSpace: 'nowrap' }}>
        {LABELS.logo}
      </span>
      <div style={itemsStyle}>
        <button type="button" onClick={onAbout} style={buttonStyle}>
          {LABELS.about}
        </button>
        <span style={ctaStyle}>{LABELS.cta}</span>
        <span style={itemStyle}>{LABELS.more}</span>
        <span style={itemStyle}>{LABELS.profile}</span>
      </div>
    </nav>
  )
}
"""


def apply_navbar(data: dict[str, str]) -> list[str]:
    changed: list[str] = []
    navbar_rel = "frontend/src/Navbar.tsx"
    navbar = NAVBAR_TEMPLATE
    for token, key in (
        ("%%LOGO%%", "logo"),
        ("%%ABOUT%%", "about"),
        ("%%CTA%%", "cta"),
        ("%%MORE%%", "more"),
        ("%%PROFILE%%", "profile"),
    ):
        navbar = navbar.replace(token, json.dumps(data[key]))
    write_if_changed(navbar_rel, navbar, changed)

    about_rel = "frontend/src/About.tsx"
    about = read_text(about_rel)
    original_about = about
    if "export type AboutHandle" not in about:
        old_import = "import { useRef } from 'react'"
        if old_import not in about:
            raise TaskError("Unexpected About.tsx imports")
        about = about.replace(
            old_import,
            "import { forwardRef, useImperativeHandle, useRef } from 'react'",
            1,
        )
        about = about.replace(
            "export default function About() {",
            "const About = forwardRef<AboutHandle>(function About(_, ref) {",
            1,
        )
        if "const About = forwardRef<AboutHandle>" not in about:
            raise TaskError("Could not convert About.tsx to a ref component")
        about = about.replace(
            "  const box = useRef<HTMLDialogElement>(null)\n",
            "  const box = useRef<HTMLDialogElement>(null)\n"
            "  useImperativeHandle(ref, () => ({ "
            "open: () => box.current?.showModal() }))\n",
            1,
        )
        if "useImperativeHandle(ref" not in about:
            raise TaskError("Could not add the About open handle")
        marker = "const About = forwardRef<AboutHandle>"
        index = about.index(marker)
        about = (
            about[:index]
            + "export type AboutHandle = { open: () => void }\n\n"
            + about[index:]
        )
        about, closed = re.subn(
            r"\n}\s*$",
            "\n})\n\nexport default About\n",
            about,
            count=1,
        )
        if closed != 1:
            raise TaskError("Could not close the About ref component")
    if about == original_about:
        raise TaskError("About.tsx already exposes an open handle")
    write_if_changed(about_rel, about, changed)

    app_rel = "frontend/src/App.tsx"
    app = read_text(app_rel)
    original_app = app
    if "import About, { type AboutHandle } from './About'" not in app:
        old_about_import = "import About from './About'\n"
        if old_about_import not in app:
            raise TaskError("Could not find the About import in App.tsx")
        app = app.replace(
            old_about_import,
            "import About, { type AboutHandle } from './About'\n"
            "import Navbar from './Navbar'\n",
            1,
        )
    if "const aboutRef = useRef<AboutHandle>(null)" not in app:
        app, count_ref = re.subn(
            r"(export default function App\(\) \{\n)",
            r"\1  const aboutRef = useRef<AboutHandle>(null)\n",
            app,
            count=1,
        )
        if count_ref != 1:
            raise TaskError("Could not add the About ref in App.tsx")
    if "<Navbar " not in app:
        app, count_nav = re.subn(
            r"(<main\b[^>]*>\n)",
            lambda match: match.group(1)
            + "        <Navbar onAbout={() => aboutRef.current?.open()} />\n",
            app,
            count=1,
        )
        if count_nav != 1:
            raise TaskError("Could not find the main element in App.tsx")
    if "<About ref={aboutRef} />" not in app:
        if "<About />" not in app:
            raise TaskError("Could not find the About component in App.tsx")
        app = app.replace("<About />", "<About ref={aboutRef} />", 1)
    if app == original_app:
        raise TaskError("Navbar already wired into App.tsx")
    write_if_changed(app_rel, app, changed)
    return changed


def apply_meta_description(data: dict[str, str]) -> list[str]:
    changed: list[str] = []
    index_rel = "frontend/index.html"
    index = read_text(index_rel)
    escaped = html.escape(data["description"], quote=False)
    tag = f'<meta name="description" content="{escaped}" />'
    if re.search(r'<meta\s+name="description"', index):
        index = re.sub(
            r'<meta\s+name="description"[^>]*>',
            lambda _match: tag,
            index,
            count=1,
        )
    else:
        index, inserted = re.subn(
            r"(\n[ \t]*</head>)",
            lambda match: f"\n    {tag}{match.group(1)}",
            index,
            count=1,
        )
        if inserted != 1:
            raise TaskError("Could not find </head> in frontend/index.html")
    write_if_changed(index_rel, index, changed)
    if not changed:
        raise TaskError("Meta description was already identical")
    return changed


APPLIERS = {
    "colours": apply_colours,
    "navbar": apply_navbar,
    "meta_description": apply_meta_description,
}


def validate_changes(
    task: dict[str, object], changed: list[str], baseline_untracked: set[str]
) -> list[str]:
    allowed = set(str(path) for path in task["allowed_files"])
    if not changed:
        raise TaskError("Task produced no file changes")
    unexpected = set(changed) - allowed
    if unexpected:
        raise TaskError(
            f"Task changed files outside allowed_files: {sorted(unexpected)}"
        )

    tracked_changed = set(git_output("diff", "--name-only").splitlines())
    untracked_now = set(
        git_output("ls-files", "--others", "--exclude-standard").splitlines()
    )
    new_untracked = untracked_now - baseline_untracked

    bad_tracked = tracked_changed - allowed
    if bad_tracked:
        raise TaskError(
            f"Unexpected tracked changes outside allowed_files: {sorted(bad_tracked)}"
        )
    bad_untracked = new_untracked - allowed
    if bad_untracked:
        raise TaskError(
            f"Unexpected new files outside allowed_files: {sorted(bad_untracked)}"
        )

    actual_changed = tracked_changed | new_untracked
    if actual_changed != set(changed):
        raise TaskError(
            "Changed files do not match the task handler's report: "
            f"{sorted(actual_changed)} vs {sorted(changed)}"
        )
    return sorted(actual_changed)


def run_frontend_build() -> None:
    result = run_command(
        ["npm", "run", "build"], cwd=REPO_ROOT / "frontend", check=False
    )
    if result.returncode != 0:
        raise TaskError(
            "npm run build failed:\n"
            f"{result.stdout[-3000:]}\n{result.stderr[-3000:]}"
        )
    log.info("npm run build passed")


def commit_task(task: dict[str, object], changed: list[str]) -> None:
    branch = git_output("rev-parse", "--abbrev-ref", "HEAD")
    if branch != BRANCH or branch == "main":
        raise TaskError(f"Refusing to commit on branch {branch!r}")
    allowed = set(str(path) for path in task["allowed_files"])
    if not set(changed).issubset(allowed):
        raise TaskError("Attempted to stage a file outside allowed_files")

    git("add", "--", *changed)
    staged = set(git_output("diff", "--cached", "--name-only").splitlines())
    if not staged:
        raise TaskError("Nothing staged for commit")
    if staged != set(changed):
        raise TaskError(
            f"Staged files {sorted(staged)} do not match task files {sorted(changed)}"
        )
    if not staged.issubset(allowed):
        raise TaskError("Staged files include paths outside allowed_files")

    result = git("commit", "-m", str(task["commit_message"]), check=False)
    if result.returncode != 0:
        raise TaskError(
            f"git commit failed:\n{result.stdout}\n{result.stderr}"
        )
    log.info(
        "Committed task %s as %s",
        task["id"],
        git_output("rev-parse", "--short", "HEAD"),
    )


def process_task(
    task: dict[str, object], baseline_untracked: set[str]
) -> tuple[bool, str | None]:
    task_id = str(task["id"])
    if task_already_committed(task):
        log.info("Task %s already has a commit; skipping", task_id)
        return True, None

    allowed = [str(path) for path in task["allowed_files"]]
    applier = APPLIERS.get(str(task["type"]))
    if applier is None:
        message = f"No applier registered for task type {task['type']!r}"
        log.error("Task %s failed: %s", task_id, message)
        return False, message

    feedback: str | None = None
    for attempt in range(1, MAX_ATTEMPTS + 1):
        snapshot = snapshot_files(allowed)
        try:
            log.info(
                "Task %s attempt %d/%d (%s)",
                task_id,
                attempt,
                MAX_ATTEMPTS,
                task.get("_source", ""),
            )
            raw = ask_model(task, feedback)
            log.info("Task %s model output: %s", task_id, raw[:2000])
            parsed = parse_json_response(raw)
            validated = validate_output(task, parsed)
            changed = applier(validated)
            actual = validate_changes(task, changed, baseline_untracked)
            run_frontend_build()
            actual = validate_changes(task, changed, baseline_untracked)
            commit_task(task, actual)
            log.info("Task %s passed", task_id)
            return True, None
        except Exception as exc:  # Keep the queue running on any task failure.
            feedback = str(exc)
            log.error(
                "Task %s attempt %d failed: %s", task_id, attempt, feedback
            )
            git("reset", "-q", check=False)
            restore_files(snapshot)

    log.error("Task %s skipped after %d attempts", task_id, MAX_ATTEMPTS)
    return False, feedback


def main() -> int:
    setup_logging()
    log.info("Queue started")

    try:
        ensure_branch()
        tasks = load_tasks()
    except TaskError as exc:
        log.error("Queue cannot start: %s", exc)
        print(f"Queue cannot start: {exc}")
        return 1

    baseline_untracked = set(
        git_output("ls-files", "--others", "--exclude-standard").splitlines()
    )
    results: list[tuple[dict[str, object], bool, str | None]] = []
    for task in tasks:
        passed, reason = process_task(task, baseline_untracked)
        results.append((task, passed, reason))

    print("\nQueue summary:")
    passed_count = 0
    for task, passed, reason in results:
        if passed:
            passed_count += 1
            print(f"  PASS  {task['id']}: {task['title']}")
        else:
            short_reason = (reason or "validation failed").replace("\n", " ")
            if len(short_reason) > 180:
                short_reason = short_reason[:177] + "..."
            print(f"  FAIL  {task['id']}: {task['title']} — {short_reason}")
    failed_count = len(results) - passed_count
    print(
        f"\n{passed_count} passed, {failed_count} failed/skipped. "
        f"Log: {LOG_PATH}"
    )
    log.info(
        "Queue finished: %d passed, %d failed/skipped",
        passed_count,
        failed_count,
    )
    return 0 if failed_count == 0 else 1


if __name__ == "__main__":
    sys.exit(main())





