#!/bin/sh
set -eu

cd -- "$(dirname -- "$0")"
for path in zensical.toml requirements.lock docs; do
  if [ ! -e "$path" ]; then
    printf 'Missing preview input: %s\n' "$path" >&2
    exit 1
  fi
done

# Official Python image, pinned to the Linux amd64 manifest for the wheel lock.
image=docker.io/library/python:3.14-slim@sha256:080b4f1282edb604b21e61dfca35d1d215ed6cd1c17de27ccfc34e6fadc4ee49
printf '%s\n' 'Starting documentation preview at http://127.0.0.1:8000 (Ctrl+C to stop)'
exec docker run --rm --init --platform linux/amd64 \
  --publish 127.0.0.1:8000:8000 --workdir /preview \
  --mount "type=bind,src=$PWD/zensical.toml,dst=/preview/zensical.toml,readonly" \
  --mount "type=bind,src=$PWD/requirements.lock,dst=/preview/requirements.lock,readonly" \
  --mount "type=bind,src=$PWD/docs,dst=/preview/docs,readonly" \
  "$image" sh -ec '
    python -m venv /tmp/zensical-env
    /tmp/zensical-env/bin/python -m pip install --disable-pip-version-check --require-hashes --only-binary=:all: -r requirements.lock
    exec /tmp/zensical-env/bin/zensical serve --dev-addr 0.0.0.0:8000
  '
