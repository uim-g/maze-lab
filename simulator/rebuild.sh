#!/bin/sh
set -eu
cd "$(dirname "$0")"
node legacy/build.cjs
node legacy/phase2.cjs
for n in 3 4 41 42 43 5 6 61 7 8 9
do
  node legacy/build$n.cjs
done
node sprint/S1.1/build.cjs
node sprint/S1.1-Appearance/build.cjs
node sprint/S1.1-Appearance/verify.cjs
cmp MazeLab-Apple-Dark.html sprint/S1.1-Appearance/MazeLab-Apple-Dark.html
tmp=$(mktemp)
trap 'rm -f "$tmp"' EXIT
node v17.cjs "$tmp"
cmp MazeSimulator-V17.html "$tmp"
node tests/v17.cjs
