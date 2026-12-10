#!/usr/bin/env python3
"""Automated static integrity, link, SEO, accessibility, and modularity check suite."""

import json
import xml.etree.ElementTree as ET
import re
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ERRORS = []
WARNINGS = []


def check(cond: bool, msg: str):
    if not cond:
        ERRORS.append(msg)


def main():
    html_files = sorted(ROOT.glob("*.html"))
    css_files = sorted((ROOT / "css").rglob("*.css"))
    js_files = sorted((ROOT / "js").rglob("*.js"))

    check(len(html_files) == 4, f"Expected 4 HTML files, found {len(html_files)}")
    check((ROOT / "robots.txt").exists(), "Missing robots.txt")
    check((ROOT / "sitemap.xml").exists(), "Missing sitemap.xml")
    check((ROOT / "README.md").exists(), "Missing README.md")

    # 1. Forbidden strings check across source files
    forbidden = [
        ("Add Photo", "Placeholder 'Add Photo' found"),
        ("encrypted-tbn0", "Low-res Google thumbnail hotlink found"),
        ("assests/", "Misspelled 'assests/' path found"),
        ("logo.jpg", "Watermarked logo.jpg reference found"),
        ("../shared/", "Unresolved external ../shared/ dependency found"),
        ('href="#"', "Dead href='#' link found"),
        ("onmouseover=", "Inline mouseover handler found"),
        ("onclick=", "Inline onclick handler found"),
        ('src=""', "Empty src='' attribute found"),
    ]

    for f in html_files + css_files + js_files:
        text = f.read_text(encoding="utf-8")
        rel = f.relative_to(ROOT)
        for token, desc in forbidden:
            check(token not in text, f"{rel}: {desc}")

    # 2. Modularity line count check (CSS & JS ideally <= 350 lines)
    max_css = max((len(f.read_text(encoding="utf-8").splitlines()), f.relative_to(ROOT)) for f in css_files)
    max_js = max((len(f.read_text(encoding="utf-8").splitlines()), f.relative_to(ROOT)) for f in js_files)
    check(max_css[0] <= 350, f"CSS file too large: {max_css[1]} ({max_css[0]} lines)")
    check(max_js[0] <= 350, f"JS file too large: {max_js[1]} ({max_js[0]} lines)")

    # 3. Verify local relative paths in HTML
    for f in html_files:
        text = f.read_text(encoding="utf-8")
        rel = f.relative_to(ROOT)
        check("<title>" in text, f"{rel}: missing <title>")
        check('name="description"' in text, f"{rel}: missing meta description")
        check("<main " in text or "<main>" in text, f"{rel}: missing <main> landmark")
        h1_count = len(re.findall(r"<h1[\s>]", text))
        check(h1_count == 1, f"{rel}: expected 1 <h1>, found {h1_count}")

        # Verify target="_blank" links have rel="noopener noreferrer"
        for m in re.finditer(r"<a\b[^>]*target=\"_blank\"[^>]*>", text):
            tag = m.group(0)
            check('rel="noopener noreferrer"' in tag, f"{rel}: missing rel='noopener noreferrer' in {tag[:80]}")

        # Verify local href/src targets exist
        for attr in ("href", "src"):
            for m in re.finditer(rf'{attr}="([^"]+)"', text):
                val = m.group(1)
                if val.startswith(("http://", "https://", "mailto:", "tel:", "#")):
                    continue
                path_part = val.split("#")[0].split("?")[0]
                if not path_part:
                    continue
                target = (f.parent / path_part).resolve()
                check(target.exists(), f"{rel}: broken local {attr}='{val}'")

        # Validate JSON-LD blocks
        for idx, m in enumerate(re.finditer(r'<script type="application/ld\+json">(.*?)</script>', text, re.S), 1):
            try:
                json.loads(m.group(1))
            except json.JSONDecodeError as exc:
                ERRORS.append(f"{rel}: invalid JSON-LD block #{idx}: {exc}")

    # 4. Verify CSS @import targets
    for f in css_files:
        text = f.read_text(encoding="utf-8")
        for m in re.finditer(r"@import\s+url\(['\"]([^'\"]+)['\"]\)", text):
            target = (f.parent / m.group(1)).resolve()
            check(target.exists(), f"{f.relative_to(ROOT)}: broken CSS @import '{m.group(1)}'")

    # 5. Verify JS ES module imports
    for f in js_files:
        text = f.read_text(encoding="utf-8")
        for m in re.finditer(r"from\s+['\"](\.[^'\"]+)['\"]", text):
            target = (f.parent / m.group(1)).resolve()
            check(target.exists(), f"{f.relative_to(ROOT)}: broken JS import '{m.group(1)}'")

    # 6. Verify JS syntax using Node if available
    node_bin = shutil.which("node")
    node_checked = 0
    if node_bin:
        for f in js_files:
            # Check the file directly so Node can finish cleanly on Windows/Node 24.
            res = subprocess.run([node_bin, "--check", str(f)], capture_output=True, text=True)
            check(res.returncode == 0, f"JS syntax error in {f.relative_to(ROOT)}: {res.stderr.strip()}")
            node_checked += 1
    else:
        WARNINGS.append("Node.js not installed in environment; skipped `node --check`.")


    # 7. Validate all SVG files are well-formed XML
    svg_files = sorted((ROOT / "assets").rglob("*.svg"))
    for sf in svg_files:
        try:
            ET.parse(sf)
        except ET.ParseError as exc:
            ERRORS.append(f"{sf.relative_to(ROOT)}: invalid SVG XML: {exc}")

    print(f"Checked {len(html_files)} HTML, {len(svg_files)} SVG (XML-valid), {len(css_files)} CSS (max {max_css[0]}L: {max_css[1]}), {len(js_files)} JS (max {max_js[0]}L: {max_js[1]}).")
    if node_checked:
        print(f"Node syntax check passed on {node_checked} JS modules.")
    for w in WARNINGS:
        print(f"WARNING: {w}")

    if ERRORS:
        print("\nFAILED CHECKS:")
        for e in ERRORS:
            print(f"  - {e}")
        sys.exit(1)

    print("ALL STATIC INTEGRITY, MODULARITY, SEO & LINK CHECKS PASSED.")


if __name__ == "__main__":
    main()
