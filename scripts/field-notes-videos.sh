#!/usr/bin/env bash
# Compress raw phone videos into web-ready clips for /field-notes.
#
#   scripts/field-notes-videos.sh <folder with the original videos>
#
# For each original listed in the map below that is found in the folder (the map
# says which journey each clip belongs to), writes
#   public/field-notes/<slug>/<slot>.mp4   H.264, ≤1280 px, ~2.5 Mb/s, AAC audio, fast start
#   public/field-notes/<slug>/<slot>.jpg   poster frame
#   public/field-notes/<slug>/<slot>.json  { width, height } for the page layout
# The slot names are the `video` beats in src/data/field-notes.ts; a beat shows
# up on the page as soon as its .mp4 exists.
#
# Options (env): MAX_SECONDS=90 trims long clips; START=0 skips the first seconds.
set -euo pipefail

src=${1:?usage: $0 <folder with original videos>}
root="$(cd "$(dirname "$0")/.." && pwd)/public/field-notes"
max=${MAX_SECONDS:-90}
start=${START:-0}

# original file name → <journey slug>/<slot name>
declare -A map=(
  # No. 01, August at CERN (HCP2025 folder)
  [VID_20250818_160015.mp4]=cern/arrival-1
  [VID_20250818_161714.mp4]=cern/arrival-2
  [VID_20250822_173752.mp4]=cern/synchrocyclotron-1
  [VID_20250822_173948.mp4]=cern/synchrocyclotron-2
  [VID_20250824_144545.mp4]=cern/lavaux-1
  [VID_20250824_144621.mp4]=cern/lavaux-2
  [VID_20250824_144755.mp4]=cern/lavaux-3
  [VID_20250824_161948.mp4]=cern/lavaux-4
  [VID_20250824_162117.mp4]=cern/lavaux-5
  [VID_20250824_162244.mp4]=cern/lavaux-6
  # (VID_20250824_144530 is an accidental reflection; VID_20250825_145001_712 is
  #  a square WhatsApp copy of 162117)
  # No. 02, CERN tour & Aussois
  [VID_20261127_162112.mp4]=aussois/antimatter-1
  [VID_20261127_162211.mp4]=aussois/antimatter-2
  [VID_20261127_163342.mp4]=aussois/antimatter-3
  [VID_20261127_143902.mp4]=aussois/atlas-1
  [VID_20261127_143932.mp4]=aussois/atlas-2
  [VID_20261127_144516.mp4]=aussois/atlas-3
  [VID_20261204_171111.mp4]=aussois/flight-sunset
  # VID_20261127_164813 (2.5 min) → aussois/alpha-g: encode alone with START=95 MAX_SECONDS=45
  # (VID_20261122_085930 is an accidental clip of the seat pocket)
)

found=0
for name in "${!map[@]}"; do
  in="$src/$name"
  [[ -f "$in" ]] || { echo "skip  $name (not in $src)"; continue; }
  slug=${map[$name]%%/*}; slot=${map[$name]#*/}
  out="$root/$slug"; mkdir -p "$out"
  echo "→ $name  ⇒  $slug/$slot.mp4"
  ffmpeg -loglevel error -stats -y -ss "$start" -i "$in" -t "$max" \
    -vf "scale='if(gt(iw,ih),min(1280,iw),-2)':'if(gt(iw,ih),-2,min(1280,ih))',format=yuv420p" \
    -c:v libx264 -preset slow -crf 26 -maxrate 2.5M -bufsize 5M \
    -c:a aac -b:a 96k -ac 2 -movflags +faststart -map_metadata -1 \
    "$out/$slot.mp4"
  ffmpeg -loglevel error -y -ss 1 -i "$out/$slot.mp4" -frames:v 1 -q:v 4 "$out/$slot.jpg"
  IFS=x read -r w h < <(ffprobe -v error -select_streams v:0 -show_entries stream=width,height -of csv=p=0:s=x "$out/$slot.mp4")
  printf '{"width":%s,"height":%s}\n' "$w" "$h" > "$out/$slot.json"
  ls -lh "$out/$slot.mp4" | awk '{print "   " $5}'
  found=$((found + 1))
done
echo "done: $found video(s) in $root"
