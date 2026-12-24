#!/bin/sh
# Renders the comment reels → reel-<film>.mp4 (1080×1920, 24 fps, about −16 LUFS, effects only: no voice, no music).
# sh build.sh                 every film from scratch
# sh build.sh lies table      only these
# sh build.sh HO13_writing   a sales film → HO13_writing_hookA_v1.mp4 + its cover (HOOK, VER, COVER=frame to change)
# RESUME=1 sh build.sh lies   keep frames already in out/ (only when the drawing code has not changed)
# SHARDS = parallel browsers (default 4). Needs node + Playwright Chromium, ffmpeg, python3 (numpy, scipy, soundfile).
set -e
cd "$(dirname "$0")"; N=${SHARDS:-4}; R=../omi-shared/render/frames.mjs; python3 -c "import soundfile, scipy"; mkdir -p out
[ $# -gt 0 ] || set -- lies unsent table visits forgotten door camera dream ask likeher
for f in "$@"; do
  case $f in HO*) O=${f}_${HOOK:-hookA}_${VER:-v1}.mp4;; *) O=reel-$f.mp4;; esac   # sales films carry their idea ID, hook and version
  [ -n "$RESUME" ] || rm -rf "out/$f"; pids=; i=0
  while [ $i -lt $N ]; do node $R . --query film=$f --out out/$f --workers 1 --shard $i/$N ${RESUME:+--resume 1} & pids="$pids $!"; i=$((i + 1)); done
  for p in $pids; do wait $p; done
  node $R . --query film=$f --dry 1 --out out/$f --events out/$f.json; python3 mix.py out/$f.json out/$f.wav
  M=$(ffmpeg -hide_banner -i out/$f.wav -af loudnorm=I=-16:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p')
  v() { echo "$M" | sed -n "s/.*\"$1\" : \"\(.*\)\".*/\1/p"; }
  ffmpeg -y -loglevel error -framerate 24 -i out/$f/f_%05d.jpg -i out/$f.wav -filter:a "loudnorm=I=-16:TP=-1.5:LRA=11:measured_I=$(v input_i):measured_TP=$(v input_tp):measured_LRA=$(v input_lra):measured_thresh=$(v input_thresh):offset=$(v target_offset),aresample=192000,alimiter=limit=0.72:level=disabled:attack=2:release=60,aresample=48000" \
    -vf "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" -c:v libx264 -preset medium -crf 22 -maxrate 14M -bufsize 28M -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv -c:a aac -b:a 256k -ar 48000 -movflags +faststart "$O"
  case $f in HO*) cp "out/$f/f_$(printf %05d ${COVER:-30}).jpg" "${O%.mp4}_cover.jpg";; esac
  echo "built $f"
done
