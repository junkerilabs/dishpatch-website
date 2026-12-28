#!/bin/sh
# Saves a product screenshot into public/shots in each width the site serves
# (see src/lib/image-loader.ts), as WebP: about a third of the size of the
# same picture as a JPEG, which matters most on a phone.
#   scripts/make-shots.sh store-home phone-home ...
#   scripts/make-shots.sh sample-corner:theme-corner   (save under another name)
# Reads shot-<name>.png, or shot-<name>.jpg, from SHOTS_DIR: by default
# .shots/raw, where `npm run shots` puts the screenshots it takes. A picture is
# never made wider than its original: a phone screenshot keeps its own width
# for the wider sizes.
# Needs sips, which comes with macOS, and cwebp (`brew install webp`).
set -eu
SHOTS_DIR="${SHOTS_DIR:-.shots/raw}"
command -v cwebp >/dev/null || { echo "cwebp is not installed. Run: brew install webp" >&2; exit 1; }
mkdir -p public/shots
for item in "$@"; do
  name="${item%%:*}"
  source="$SHOTS_DIR/shot-${item##*:}.png"
  [ -f "$source" ] || source="$SHOTS_DIR/shot-${item##*:}.jpg"
  [ -f "$source" ] || { echo "No screenshot for $name in $SHOTS_DIR" >&2; exit 1; }
  original=$(sips -g pixelWidth "$source" | awk '/pixelWidth/ {print $2}')
  for width in 360 720 1080 1280; do
    target="public/shots/$name-$width.webp"
    if [ "$width" -lt "$original" ]; then
      cwebp -quiet -q 80 -resize "$width" 0 "$source" -o "$target"
    else
      cwebp -quiet -q 80 "$source" -o "$target"
    fi
  done
  echo "$name: $(du -ch public/shots/$name-*.webp | tail -1 | cut -f1)"
done
