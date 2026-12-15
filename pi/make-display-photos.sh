#!/bin/bash
# Make screen-sized copies of the family photos so the Pi 3 B+ can crossfade them smoothly.
# Originals stay untouched in ~/familyhub/photos/originals.
# Copies go to ~/familyhub/photos/display, which the server prefers once it exists.
# Needs ImageMagick:  sudo apt install -y imagemagick
set -euo pipefail
SRC="${1:-$HOME/familyhub/photos/originals}"
OUT="$HOME/familyhub/photos/display"
TMP="$OUT.tmp"
command -v convert >/dev/null || { echo "ImageMagick is not installed (sudo apt install -y imagemagick)" >&2; exit 1; }
rm -rf "$TMP"; mkdir -p "$TMP"
n=0
while IFS= read -r -d '' f; do
  rel="${f#$SRC/}"; dest="$TMP/${rel%.*}.jpg"
  mkdir -p "$(dirname "$dest")"
  convert "$f" -auto-orient -resize '1280x1280>' -strip -quality 82 "$dest"
  n=$((n+1)); [ $((n % 25)) -eq 0 ] && echo "$n done"
done < <(find "$SRC" -type f \( -iname '*.jpg' -o -iname '*.jpeg' -o -iname '*.png' -o -iname '*.webp' \) -print0)
rm -rf "$OUT"; mv "$TMP" "$OUT"
echo "Made $n display photos in $OUT"
curl -fs "http://localhost:8080/api/photos?rescan=1" >/dev/null && echo "Server rescanned." || true
