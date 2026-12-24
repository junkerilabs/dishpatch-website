#!/bin/sh
# Saves a product screenshot into public/shots in each width the site serves
# (see src/lib/image-loader.ts). Uses sips, which comes with macOS.
#   scripts/make-shots.sh store-home phone-home ...
#   scripts/make-shots.sh sample-corner:theme-corner   (save under another name)
# Reads shot-<name>.jpg from SHOTS_DIR. A picture is never made wider than its
# original: a 390 px phone screenshot is copied as it is for the wider sizes.
set -eu
SHOTS_DIR="${SHOTS_DIR:-/Users/manish/Projects/ideas/makalu-web/frontend-next/docs/storefront-theme-generator/screenshots}"
mkdir -p public/shots
for item in "$@"; do
  name="${item%%:*}"
  source="$SHOTS_DIR/shot-${item##*:}.jpg"
  original=$(sips -g pixelWidth "$source" | awk '/pixelWidth/ {print $2}')
  for width in 320 640 1280; do
    target="public/shots/$name-$width.jpg"
    if [ "$width" -lt "$original" ]; then
      sips --resampleWidth "$width" -s format jpeg -s formatOptions 72 "$source" --out "$target" >/dev/null
    else
      cp "$source" "$target"
    fi
  done
  echo "$name: $(du -ch public/shots/$name-*.jpg | tail -1 | cut -f1)"
done
