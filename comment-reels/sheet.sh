#!/bin/sh
# Contact sheet of one film for checking: sh sheet.sh lies "0.5,1.8,…"
cd "$(dirname "$0")"; rm -rf out/sheet-$1; node ../omi-shared/render/frames.mjs . --query film=$1 --out out/sheet-$1 --workers 1 --at "$2" && ffmpeg -y -loglevel error -pattern_type glob -i "out/sheet-$1/s_*.jpg" -vf "scale=400:-1,tile=5x2:padding=6" -frames:v 1 out/sheet-$1.jpg
