#!/usr/bin/env bash
# Run ON the server, from the app folder (e.g. /var/www/Computer):  bash deploy-bytecycle.sh /root/bytecycle-hero.bundle
# Builds in a separate copy first. The live site is only switched if that build works, and the old version is kept.
set -euo pipefail
BUNDLE="${1:?path to bytecycle-hero.bundle}"; APP="$(pwd)"; NAME="${PM2_NAME:-nobs-computers}"; TS="$(date +%Y%m%d-%H%M%S)"; OLD="$APP.before-$TS"; NEW="$APP.new-$TS"
[ -f package.json ] && [ -f .env.local ] || { echo "Run this from the app folder (package.json and .env.local must be here)."; exit 1; }
if ! git diff --quiet || ! git diff --cached --quiet; then echo "This server has edits that are not in git. Stopping so nothing is lost:"; git status --short; exit 1; fi
cp -a "$APP" "$NEW"; cd "$NEW"
git fetch -q "$BUNDLE" bytecycle-hero
git merge --no-edit FETCH_HEAD || { echo "The server has different commits. Nothing was changed. Merge by hand in $NEW"; exit 1; }
npm ci --no-audit --no-fund && npm run build
pm2 stop "$NAME"; mv "$APP" "$OLD"; mv "$NEW" "$APP"; cd "$APP"; pm2 restart "$NAME"; sleep 5
ok=1; for u in / /credits /donate /impact /build /login /bytecycle/film.mp4; do c=$(curl -s -o /dev/null -w '%{http_code}' "http://127.0.0.1:3000$u" || true); echo "$u $c"; [ "$c" = 200 ] || ok=0; done
if [ $ok = 0 ]; then echo "A page failed. Putting the old version back."; pm2 stop "$NAME"; mv "$APP" "$APP.failed-$TS"; mv "$OLD" "$APP"; cd "$APP"; pm2 restart "$NAME"; exit 1; fi
echo "Live. To undo: pm2 stop $NAME && mv $APP $APP.undone && mv $OLD $APP && cd $APP && pm2 restart $NAME"
