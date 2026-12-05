#!/bin/sh
# Assembles assets/roosevelt-yards.js from module-src.js and data-block.js (run generate-data.py first). Run from the film's folder.
python3 - <<'PY'
src = open('refs/roosevelt-yards/module-src.js').read(); data = open('refs/roosevelt-yards/data-block.js').read()
assert '/*__DATA__*/' in src
open('assets/roosevelt-yards.js', 'w').write(src.replace('/*__DATA__*/', data))
PY
