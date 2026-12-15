#!/usr/bin/env bash
# Copy model modules from model-library/<slug>/<slug>.js to Chicago Cityscape's js/models/<slug>.js.
#   bash model-library/_tools/sync-cityscape.sh [--apply] [slug ...]
# Without --apply, lists what differs and changes nothing. Only modules Cityscape already has are synced (adding a
# new model to the Development Map is a separate, reviewed step). Cityscape is its own repo with its own deploy:
# review and commit there.
set -euo pipefail
LIB="$(cd "$(dirname "$0")/.." && pwd)"
DEST="${CITYSCAPE_MODELS:-$HOME/Sites/Chicago Cityscape/js/models}"
apply=0; slugs=()
for a in "$@"; do [ "$a" = "--apply" ] && apply=1 || slugs+=("$a"); done
[ -d "$DEST" ] || { echo "no $DEST" >&2; exit 1; }
if [ ${#slugs[@]} -eq 0 ]; then
	for d in "$LIB"/*/; do s="$(basename "$d")"; [ "${s:0:1}" = "_" ] || slugs+=("$s"); done
fi
for s in "${slugs[@]}"; do
	src="$LIB/$s/$s.js" dst="$DEST/$s.js"
	[ -f "$src" ] || { echo "skip $s: no $src"; continue; }
	[ -f "$dst" ] || { echo "skip $s: not in Cityscape's js/models"; continue; }
	if cmp -s "$src" "$dst"; then echo "same $s"; continue; fi
	echo "DIFF $s ($(diff "$dst" "$src" | grep -c '^[<>]') lines)"
	[ $apply -eq 1 ] && cp "$src" "$dst" && echo "  copied"
done
[ $apply -eq 1 ] || echo "(dry run; --apply to copy)"
