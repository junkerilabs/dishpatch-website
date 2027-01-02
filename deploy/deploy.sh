#!/bin/sh
# Builds and starts the website on this server, or puts the previous one back.
#
#   sh deploy/deploy.sh            build the checked-out commit and start it
#   sh deploy/deploy.sh rollback   start the image that ran before
#
# Run it in a checkout of this repository on the server, with deploy/.env
# filled in from deploy/.env.example. If the new website does not come up
# healthy, the previous image is started again.
set -eu
cd "$(dirname "$0")"
[ -f .env ] || { echo "Copy .env.example to .env and fill it in first." >&2; exit 1; }

setting() { sed -n "s/^$1=//p" .env | tail -n 1; }
set_setting() {
  grep -v "^$1=" .env > .env.next || true
  echo "$1=$2" >> .env.next
  mv .env.next .env
}
start() { docker compose -f compose.yaml up -d --wait; }

current="$(setting WEBSITE_IMAGE)"
previous="$(setting WEBSITE_PREVIOUS_IMAGE)"

if [ "${1:-}" = "rollback" ]; then
  [ -n "$previous" ] || { echo "There is no previous image to go back to." >&2; exit 1; }
  set_setting WEBSITE_IMAGE "$previous"
  set_setting WEBSITE_PREVIOUS_IMAGE "$current"
  if ! start; then
    echo "$previous did not come up either. Going back to $current." >&2
    set_setting WEBSITE_IMAGE "$current"
    set_setting WEBSITE_PREVIOUS_IMAGE "$previous"
    start
    echo "$(date -u +%FT%TZ) failed rollback to $previous, back to $current" >> deploys.log
    exit 1
  fi
  echo "$(date -u +%FT%TZ) rollback to $previous" >> deploys.log
  echo "Back on $previous"
  exit 0
fi

url="$(setting WEBSITE_URL)"
case "$url" in
  "" | *replace-with*) echo "Set WEBSITE_URL in deploy/.env first." >&2; exit 1 ;;
esac
# Files git does not know count too: the build copies the whole checkout.
[ -z "$(git status --porcelain)" ] || {
  echo "The checkout has changes or extra files. Deploy a clean commit." >&2
  git status --short >&2
  exit 1
}
image="dishpatch-website:$(git rev-parse --short=12 HEAD)"
docker build --pull=false --build-arg NEXT_PUBLIC_SITE_URL="$url" -t "$image" ..
if [ "$image" != "$current" ]; then
  set_setting WEBSITE_PREVIOUS_IMAGE "$current"
  set_setting WEBSITE_IMAGE "$image"
fi
if start; then
  echo "$(date -u +%FT%TZ) deployed $image" >> deploys.log
  echo "Running $image"
elif [ -n "$current" ] && [ "$image" != "$current" ]; then
  echo "The new website did not come up. Going back to $current." >&2
  set_setting WEBSITE_IMAGE "$current"
  set_setting WEBSITE_PREVIOUS_IMAGE "$previous"
  start
  echo "$(date -u +%FT%TZ) failed $image, back to $current" >> deploys.log
  exit 1
else
  echo "The website did not come up: docker compose -f compose.yaml logs" >&2
  exit 1
fi
