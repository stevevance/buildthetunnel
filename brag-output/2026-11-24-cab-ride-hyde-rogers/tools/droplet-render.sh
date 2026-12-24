#!/usr/bin/env bash
# Render the film on a DigitalOcean GPU droplet, copy the MP4 back, and destroy the droplet.
#
#   ./build.py --no-render                  # first, on the Mac: the announcements (macOS `say`), timing and check
#   tools/droplet-render.sh cab-ride-full-route-v18.mp4 [size] [region]
#   FRAME=1080 tools/droplet-render.sh ...  # frame size for tools/direct-render.mjs --size (default 4k)
#   RENDER_ARGS="--no-cards" tools/droplet-render.sh ...   # more of direct-render.mjs's options (--no-minimap, --web, ...)
#   RENDER_ARGS="--workers 3" tools/droplet-render.sh ...   # three Chromes at once, each on a part of the film (not yet timed on a server)
#
# Defaults: an RTX 6000 Ada (gpu-6000adax1-48gb, $1.57/hr) in tor1. Which GPU sizes a region has changes; see
#   doctl compute size list --output json      (each size's "regions")
# On the droplet Chrome draws on the NVIDIA GPU (ANGLE over EGL; __EGL_VENDOR_LIBRARY_FILENAMES picks NVIDIA's driver),
# but has no 4K H.264 encoder, so tools/direct-render.mjs sends each frame back as a JPEG and ffmpeg encodes it with
# NVENC. About 9.6 frames/s at 4K (the 209 s film in about 11 minutes), against about 4 on an M1 Mac.
# The droplet bills while it exists: this destroys it at the end, and on any error (see the trap).
#
# Progress: everything is written, timestamped, to <output>.log beside the video as it happens (the render's own
# "frame k / n (… frames/s, about … min left)" lines every 150 frames), and on the droplet to /root/btt/brag-output/<film>/render.log.
#   tail -f <output>.log                     # follow it
set -euo pipefail
OUT=${1:?usage: tools/droplet-render.sh <output.mp4> [size] [region]}
SIZE=${2:-gpu-6000adax1-48gb}
REGION=${3:-tor1}
KEY=${SSH_KEY_ID:-56210768}                 # SV-MacBook-Air-ed25519 (~/.ssh/id_ed25519)
NAME=cab-render-$(date +%s)
HERE=$(cd "$(dirname "$0")/.." && pwd)
REPO=$(cd "$HERE/../.." && pwd)                   # the repo: the film reaches its model-library/ through a link
R=/root/btt/brag-output/$(basename "$HERE")      # the film on the server, in the repo's layout
SSH=(ssh -o StrictHostKeyChecking=accept-new -o BatchMode=yes -o ConnectTimeout=10)
LOG="$HERE/${OUT%.mp4}.log"
STARTED=$(date +%s)
# every line, from here and from the droplet, timestamped into the log as well as to the terminal
stamp() { while IFS= read -r line; do printf '[%s] %s\n' "$(date +%H:%M:%S)" "$line"; done; }
exec > >(stamp | tee -a "$LOG") 2>&1
elapsed() { local s=$(( $(date +%s) - STARTED )); printf '%dm%02ds' $((s / 60)) $((s % 60)); }
echo "Log: $LOG"

echo "Creating $NAME ($SIZE, $REGION)..."
IP=$(doctl compute droplet create "$NAME" --size "$SIZE" --region "$REGION" --image gpu-h100x1-base \
  --ssh-keys "$KEY" --wait --format PublicIPv4 --no-header)
PRICE=$(doctl compute size list --output json | python3 -c "import json,sys; print(next(s['price_hourly'] for s in json.load(sys.stdin) if s['slug'] == '$SIZE'))" 2>/dev/null || echo 0)
cost() { python3 -c "print(f'about \${$PRICE * ($(date +%s) - $STARTED) / 3600:.2f}')"; }
# KEEP=1 keeps the droplet after a successful run (it still bills: delete it with the command printed); errors always destroy it
trap 'rc=$?; if [ "${KEEP:-0}" = 1 ] && [ $rc = 0 ]; then echo "Keeping $NAME after $(elapsed) ($(cost) so far, \$$PRICE/hr): doctl compute droplet delete -f $NAME"; else echo "Destroying $NAME after $(elapsed) ($(cost) at \$$PRICE/hr)"; doctl compute droplet delete -f "$NAME"; fi' EXIT
echo "  $IP"
echo "Waiting for it to boot..."
waited=0
until "${SSH[@]}" root@"$IP" 'cloud-init status 2>/dev/null | grep -q "done\|error"' 2>/dev/null; do
  sleep 10; waited=$((waited + 10))
  if (( waited % 60 == 0 )); then echo "  still booting ($(elapsed))"; fi
done

echo "Installing Node 22, ffmpeg and Chrome..."
"${SSH[@]}" root@"$IP" 'export DEBIAN_FRONTEND=noninteractive; set -e
  curl -fsSL https://deb.nodesource.com/setup_22.x | bash - >/dev/null
  curl -fsSLo /tmp/chrome.deb https://dl.google.com/linux/direct/google-chrome-stable_current_amd64.deb
  apt-get install -y -q nodejs ffmpeg /tmp/chrome.deb >/tmp/apt.log 2>&1'

# The repo's layout on the server: the film in /root/btt/brag-output/<film>, the model library beside it in
# /root/btt/model-library, and links copied as links, so the film's model-library link resolves there as it does here
echo "Copying the project..."
"${SSH[@]}" root@"$IP" "mkdir -p $R /root/btt/model-library"
rsync -az -e "${SSH[*]}" --exclude private --exclude stills --exclude refs --exclude '*.glb' \
  "$REPO"/model-library/ root@"$IP":/root/btt/model-library/
rsync -az -e "${SSH[*]}" --exclude node_modules --exclude '*.mp4' --exclude '*.log' --exclude previews --exclude blender-render-8192 --exclude .hyperframes --exclude assets/people-src --exclude refs --exclude .git --exclude .linode-token \
  "$HERE"/ root@"$IP":"$R"/
"${SSH[@]}" root@"$IP" "cd $R && npm install --no-audit --no-fund >/dev/null 2>&1"

echo "Rendering ($(elapsed) in)..."
"${SSH[@]}" root@"$IP" "set -o pipefail; cd $R && export __EGL_VENDOR_LIBRARY_FILENAMES=/usr/share/glvnd/egl_vendor.d/10_nvidia.json \
  CHROME=/usr/bin/google-chrome CHROME_ARGS='--no-sandbox --use-angle=gl-egl' && node tools/direct-render.mjs --size ${FRAME:-4k} ${RENDER_ARGS:-} --output '$OUT' 2>&1 | tee render.log"

echo "Copying $OUT back..."
rsync -az -e "${SSH[*]}" root@"$IP":"$R"/"$OUT" "$HERE"/"$OUT"
echo "Done in $(elapsed): $HERE/$OUT"
