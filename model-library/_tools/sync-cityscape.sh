#!/usr/bin/env bash
# Copy model modules from model-library/<slug>/<slug>.js, and shared kits from model-library/_lib/<f>.js, to Chicago
# Cityscape's js/models/.
#   bash model-library/_tools/sync-cityscape.sh [--apply] [slug|kit ...]
# Without --apply, lists what differs and changes nothing. Only files Cityscape already has are synced (adding a new
# model to the Development Map is a separate, reviewed step). Cityscape's js/models/ is flat, so imports are
# rewritten on the way: "../<slug>/<slug>.js" and "../_lib/<f>.js" become "./<slug>.js" and "./<f>.js". A module whose
# imports js/models/ doesn't have is skipped, with the file to copy there first.
# Cityscape is its own repo with its own deploy: review and commit there.
set -euo pipefail
LIB="$(cd "$(dirname "$0")/.." && pwd)"
DEST="${CITYSCAPE_MODELS:-$HOME/Sites/Chicago Cityscape/js/models}"
apply=0; names=()
for a in "$@"; do [ "$a" = "--apply" ] && apply=1 || names+=("$a"); done
[ -d "$DEST" ] || { echo "no $DEST" >&2; exit 1; }
if [ ${#names[@]} -eq 0 ]; then
	for f in "$LIB"/_lib/*.js; do [ -e "$f" ] && names+=("$(basename "$f" .js)"); done
	for d in "$LIB"/*/; do s="$(basename "$d")"; [ "${s:0:1}" = "_" ] || names+=("$s"); done
fi
flat() { sed -E 's#(from[[:space:]]*|import[[:space:]]*\(?[[:space:]]*)"\.\./(_lib/)?([a-z0-9-]+/)?([A-Za-z0-9_.-]+\.js)"#\1"./\4"#g' "$1"; }
tmp="$(mktemp)"; trap 'rm -f "$tmp"' EXIT
for s in "${names[@]}"; do
	if [ -f "$LIB/$s/$s.js" ]; then src="$LIB/$s/$s.js"; label="model-library/$s/$s.js"
	elif [ -f "$LIB/_lib/$s.js" ]; then src="$LIB/_lib/$s.js"; label="model-library/_lib/$s.js"
	else echo "skip $s: no model-library/$s/$s.js or _lib/$s.js"; continue; fi
	dst="$DEST/$s.js"
	[ -f "$dst" ] || { echo "skip $s: not in Cityscape's js/models"; continue; }
	# Keep Cityscape's own header ("// A copy of BuildTheTunnel's ..." up to its first bare "//"), pointing at the new path
	if head -1 "$dst" | grep -q "^// A copy of BuildTheTunnel's "; then
		awk 'NR == 1 || !done { print; if (NR > 1 && $0 == "//") done = 1; next } { exit }' "$dst" \
			| sed -E "1s#BuildTheTunnel's [^ ,]+#BuildTheTunnel's $label#" > "$tmp"
		flat "$src" >> "$tmp"
	else
		flat "$src" > "$tmp"
	fi
	# every relative import (in an import/export statement, not a comment) must be in js/models/ already
	missing=""
	for f in $(grep -E '^[[:space:]]*(import|export)[^"]*"\./[^"]+\.js"' "$tmp" | sed -E 's#.*"\./([^"]+\.js)".*#\1#' | sort -u); do
		[ -f "$DEST/$f" ] || missing="$missing $f"
	done
	if [ -n "$missing" ]; then echo "skip $s: imports${missing}, which js/models/ doesn't have; copy it there first"; continue; fi
	if cmp -s "$tmp" "$dst"; then echo "same $s"; continue; fi
	echo "DIFF $s ($(diff "$dst" "$tmp" | grep -c '^[<>]') lines)"
	[ $apply -eq 1 ] && cp "$tmp" "$dst" && echo "  copied"
done
[ $apply -eq 1 ] || echo "(dry run; --apply to copy)"
