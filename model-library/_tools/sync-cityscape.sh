#!/usr/bin/env bash
# Copy model modules from model-library/<slug>/<slug>.js to Chicago Cityscape's js/models/<slug>.js.
#   bash model-library/_tools/sync-cityscape.sh [--apply] [slug ...]
# Without --apply, lists what differs and changes nothing. Only modules Cityscape already has are synced (adding a
# new model to the Development Map is a separate, reviewed step). Cityscape's js/models/ is flat, so imports are
# rewritten on the way: "../<slug>/<slug>.js" and "../_lib/<f>.js" become "./<slug>.js" and "./<f>.js".
# Cityscape is its own repo with its own deploy: review and commit there.
set -euo pipefail
LIB="$(cd "$(dirname "$0")/.." && pwd)"
DEST="${CITYSCAPE_MODELS:-$HOME/Sites/Chicago Cityscape/js/models}"
apply=0; slugs=()
for a in "$@"; do [ "$a" = "--apply" ] && apply=1 || slugs+=("$a"); done
[ -d "$DEST" ] || { echo "no $DEST" >&2; exit 1; }
if [ ${#slugs[@]} -eq 0 ]; then
	for d in "$LIB"/*/; do s="$(basename "$d")"; [ "${s:0:1}" = "_" ] || slugs+=("$s"); done
fi
flat() { sed -E 's#(from[[:space:]]*|import[[:space:]]*\(?[[:space:]]*)"\.\./(_lib/)?([a-z0-9-]+/)?([A-Za-z0-9_.-]+\.js)"#\1"./\4"#g' "$1"; }
tmp="$(mktemp)"; trap 'rm -f "$tmp"' EXIT
for s in "${slugs[@]}"; do
	src="$LIB/$s/$s.js" dst="$DEST/$s.js"
	[ -f "$src" ] || { echo "skip $s: no $src"; continue; }
	[ -f "$dst" ] || { echo "skip $s: not in Cityscape's js/models"; continue; }
	# Keep Cityscape's own header ("// A copy of BuildTheTunnel's ..." up to its first bare "//"), pointing at the new path
	if head -1 "$dst" | grep -q "^// A copy of BuildTheTunnel's "; then
		awk 'NR == 1 || !done { print; if (NR > 1 && $0 == "//") done = 1; next } { exit }' "$dst" \
			| sed -E "1s#BuildTheTunnel's [^ ,]+#BuildTheTunnel's model-library/$s/$s.js#" > "$tmp"
		flat "$src" >> "$tmp"
	else
		flat "$src" > "$tmp"
	fi
	if cmp -s "$tmp" "$dst"; then echo "same $s"; continue; fi
	echo "DIFF $s ($(diff "$dst" "$tmp" | grep -c '^[<>]') lines)"
	[ $apply -eq 1 ] && cp "$tmp" "$dst" && echo "  copied"
done
[ $apply -eq 1 ] || echo "(dry run; --apply to copy)"
