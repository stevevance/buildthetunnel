#!/bin/sh
# Assembles model-library/roosevelt-yards/roosevelt-yards.js from module-src.js, data-block.js and data-extra.js (run generate-data.py first). Run from the film's folder.
python3 - <<'PY'
src = open('model-library/roosevelt-yards/refs/module-src.js').read(); data = open('model-library/roosevelt-yards/refs/data-block.js').read() + '\n' + open('model-library/roosevelt-yards/refs/data-extra.js').read()
assert '/*__DATA__*/' in src
open('model-library/roosevelt-yards/roosevelt-yards.js', 'w').write(src.replace('/*__DATA__*/', data))
PY
