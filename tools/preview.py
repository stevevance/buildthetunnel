#!/usr/bin/env python3
"""Local preview server that is safe to share through ngrok.

    python3 tools/preview.py            (from anywhere; http://127.0.0.1:8890/)

It serves the working tree, but only what .github/workflows/pages.yml publishes,
and never a hidden file or folder (.env, .git). Everything else is a 404, and
folders without an index.html are not listed. Use this, never
"python3 -m http.server" from the repo root, whenever ngrok is running.
"""
import os
import re
import sys
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

ROOT = os.path.realpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8890


def published():
    """The files and folders the deploy copies into _site/."""
    with open(os.path.join(ROOT, ".github/workflows/pages.yml"), encoding="utf-8") as f:
        block = re.search(r"cp -R((?:.|\n)*?)_site/", f.read())
    names = set(block.group(1).replace("\\", " ").split()) if block else set()
    if "index.html" not in names:
        sys.exit("Can't read the list of published files in pages.yml; not serving anything.")
    return {n for n in names if not n.startswith(".")}


ALLOWED = published()


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)

    def allowed(self):
        # check the file that would really be opened: decoded, normalized, links followed
        real = os.path.realpath(self.translate_path(self.path))
        if real == ROOT:
            return True                       # "/" is index.html
        if not real.startswith(ROOT + os.sep):
            return False
        parts = os.path.relpath(real, ROOT).split(os.sep)
        return parts[0] in ALLOWED and not any(p.startswith(".") for p in parts)

    def send_head(self):
        if not self.allowed():
            self.send_error(404)
            return None
        return super().send_head()

    def list_directory(self, path):
        self.send_error(404)
        return None

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()


if __name__ == "__main__":
    print(f"http://127.0.0.1:{PORT}/ serves {len(ALLOWED)} published files and folders from {ROOT}", flush=True)
    ThreadingHTTPServer(("127.0.0.1", PORT), Handler).serve_forever()
