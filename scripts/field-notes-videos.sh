#!/usr/bin/env bash
# Compress raw phone videos into web-ready clips for /field-notes.
#
#   scripts/field-notes-videos.sh <folder with the original videos> [journey slug]
#
# For each original listed in the map below that is found in the folder, writes
#   public/field-notes/<slug>/<slot>.mp4   H.264, ≤1280 px, ~2.5 Mb/s, AAC audio, fast start
#   public/field-notes/<slug>/<slot>.jpg   poster frame
#   public/field-notes/<slug>/<slot>.json  { width, height } for the page layout
# The slot names are the `video` beats in src/data/field-notes.ts; a beat shows
# up on the page as soon as its .mp4 exists.
#
# Options (env): MAX_SECONDS=90 trims long clips; START=0 skips the first seconds.
set -euo pipefail

src=${1:?usage: $0 <folder with original videos> [slug]}
slug=${2:-cern}
out="$(cd "$(dirname "$0")/.." && pwd)/public/field-notes/$slug"
mkdir -p "$out"
max=${MAX_SECONDS:-90}
start=${START:-0}

# original file name → slot name (journey "cern", HCP2025 folder)
declare -A map=(
  [VID_20250818_160015.mp4]=arrival-1
  [VID_20250818_161714.mp4]=arrival-2
  [VID_20250822_173752.mp4]=synchrocyclotron-1
  [VID_20250822_173948.mp4]=synchrocyclotron-2
  [VID_20250824_141405.mp4]=montreux-1
  [VID_20250824_144621.mp4]=montreux-2
  [VID_20250824_161948.mp4]=montreux-3
  [VID_20250825_145001_712.mp4]=school
)

found=0
for name in "${!map[@]}"; do
  in="$src/$name"
  [[ -f "$in" ]] || { echo "skip  $name (not in $src)"; continue; }
  slot=${map[$name]}
  echo "→ $name  ⇒  $slot.mp4"
  ffmpeg -loglevel error -stats -y -ss "$start" -i "$in" -t "$max" \
    -vf "scale='if(gt(iw,ih),min(1280,iw),-2)':'if(gt(iw,ih),-2,min(1280,ih))',format=yuv420p" \
    -c:v libx264 -preset slow -crf 26 -maxrate 2.5M -bufsize 5M \
    -c:a aac -b:a 96k -ac 2 -movflags +faststart -map_metadata -1 \
    "$out/$slot.mp4"
  ffmpeg -loglevel error -y -ss 1 -i "$out/$slot.mp4" -frames:v 1 -q:v 4 "$out/$slot.jpg"
  read -r w h < <(ffprobe -v error -select_streams v:0 -show_entries stream=width,height -of csv=p=0:s=' ' "$out/$slot.mp4")
  printf '{"width":%s,"height":%s}\n' "$w" "$h" > "$out/$slot.json"
  ls -lh "$out/$slot.mp4" | awk '{print "   " $5}'
  found=$((found + 1))
done
echo "done: $found video(s) in $out"
