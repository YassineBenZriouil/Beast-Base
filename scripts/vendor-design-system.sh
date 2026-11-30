#!/bin/sh
# Copy the YBZ Design System's built files into vendor/YBZ-Design-System/, unchanged.
# The design-system repo is private, so Vercel cannot fetch it as a submodule; the
# copies are committed instead ("Vendored copy by script" in the system's
# docs/platforms/adoption.md). Never edit the copies: re-run this script from a
# checkout of the release you want, then commit.
#
# Usage: scripts/vendor-design-system.sh [path-to-YBZ-Design-System]
set -eu

SRC="${1:-../YBZ-Design-System}"
DEST="vendor/YBZ-Design-System"

if [ ! -f "$SRC/dist/css/tokens.css" ]; then
  echo "No YBZ Design System checkout at $SRC" >&2
  exit 1
fi

mkdir -p "$DEST/dist/css" "$DEST/dist/tailwind"
cp "$SRC/dist/css/tokens.css" "$DEST/dist/css/tokens.css"
cp "$SRC/dist/tailwind/theme.css" "$DEST/dist/tailwind/theme.css"
cp "$SRC/DESIGN.md" "$DEST/DESIGN.md"

VERSION=$(sed -n 's/.*"version": *"\([^"]*\)".*/\1/p' "$SRC/package.json" | head -n 1)
COMMIT=$(git -C "$SRC" rev-parse --short HEAD 2>/dev/null || echo unknown)
printf '%s (%s)\n' "$VERSION" "$COMMIT" > "$DEST/VERSION"

echo "Vendored YBZ Design System $VERSION ($COMMIT) into $DEST"
