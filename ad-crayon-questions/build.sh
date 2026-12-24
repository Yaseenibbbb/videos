#!/bin/sh
# Renders the three cuts (hooks a, b, c + one shared body) → ad-hook-*.mp4. Needs node + Playwright Chromium, ffmpeg, python3 (numpy, scipy, soundfile).
# Prices are deliberately not shown. Every cut is 1080×1920, 24 fps, about −16 LUFS (effects only).
# sh build.sh           render everything from scratch, then assemble
# RESUME=1 sh build.sh  keep the frames already in out/ (only when the drawing code has not changed)
# SHARDS = parallel browsers (default 4)
set -e
cd "$(dirname "$0")"; N=${SHARDS:-4}; [ -n "$RESUME" ] || rm -rf out; mkdir -p out
frames() { python3 -c "import soundfile, scipy"; pids=; i=0; while [ $i -lt $N ]; do node ../omi-shared/render/frames.mjs . --workers 1 --shard $i/$N ${RESUME:+--resume 1} "$@" & pids="$pids $!"; i=$((i + 1)); done; for p in $pids; do wait $p; done; }
frames --query hook=a --from 4 --out out/body
for h in a b c; do frames --query hook=$h --to 4 --out out/$h; done
assemble() {
  h=$1; node ../omi-shared/render/frames.mjs . --query hook=$h --dry 1 --out out/$h --events out/$h.json; python3 mix.py out/$h.json out/$h.wav
  for f in out/$h/f_*.jpg out/body/f_*.jpg; do echo "file '${f#out/}'"; echo "duration 0.0416666667"; done > out/$h.txt
  M=$(ffmpeg -hide_banner -i out/$h.wav -af loudnorm=I=-16:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p')
  v() { echo "$M" | sed -n "s/.*\"$1\" : \"\(.*\)\".*/\1/p"; }
  ffmpeg -y -loglevel error -f concat -safe 0 -i out/$h.txt -i out/$h.wav -filter:a "loudnorm=I=-16:TP=-1.5:LRA=11:measured_I=$(v input_i):measured_TP=$(v input_tp):measured_LRA=$(v input_lra):measured_thresh=$(v input_thresh):offset=$(v target_offset)" \
    -vf "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" -r 24 -t 31.5 -c:v libx264 -preset medium -crf 22 -maxrate 14M -bufsize 28M -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv -c:a aac -b:a 192k -ar 48000 -movflags +faststart ad-hook-$h.mp4
  cp out/$h/f_00000.jpg cover-hook-$h.jpg
}
for h in a b c; do assemble $h; done
echo built
