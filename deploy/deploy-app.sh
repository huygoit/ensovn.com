#!/usr/bin/env bash
# =============================================================================
# Deploy / cập nhật app sau khi đã git pull vào APP_DIR
# - Tắt PM2 TRƯỚC khi build (tránh race: ace build xóa build/ → PM2 tự restart thiếu file)
# - npm ci + ace build
# - Copy .env + JSON moderation (bắt buộc)
# - Migration + PM2 start lại + healthcheck
#
# Cách dùng (trên VPS, sau khi pull code):
#   sudo bash /opt/chatforhung-deploy/deploy-app.sh
# =============================================================================

source "$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)/lib.sh"

need_root
load_properties

[[ -d "$APP_DIR" ]] || die "Chưa có thư mục $APP_DIR — pull code trước."
[[ -f "$APP_DIR/package.json" ]] || die "Không thấy package.json trong $APP_DIR — git pull chưa đúng?"

echo "==> Đồng bộ ownership ${APP_USER}"
chown -R "${APP_USER}:${APP_USER}" "$APP_DIR"

echo "==> Ghi .env production"
# Giữ APP_KEY cũ nếu .env đã có và properties để trống
if [[ -z "${APP_KEY:-}" && -f "${APP_DIR}/.env" ]]; then
  EXISTING_KEY="$(grep -E '^APP_KEY=' "${APP_DIR}/.env" | head -1 | cut -d= -f2- || true)"
  if [[ -n "$EXISTING_KEY" ]]; then
    APP_KEY="$EXISTING_KEY"
    echo "Giữ APP_KEY hiện có trong ${APP_DIR}/.env"
  fi
fi
write_app_env "${APP_DIR}/.env"
write_pm2_ecosystem

# ---------------------------------------------------------------------------
# QUAN TRỌNG: dừng PM2 trước khi build.
# ace build xóa/ghi đè thư mục build/ — nếu PM2 còn chạy (cwd=build) sẽ crash,
# rồi autorestart boot thiếu .env/JSON → ENOENT / Connection refused.
# ---------------------------------------------------------------------------
echo "==> Dừng PM2 trước khi build (tránh race build/)"
if sudo -u "$APP_USER" -H pm2 describe "$PM2_APP_NAME" >/dev/null 2>&1; then
  sudo -u "$APP_USER" -H pm2 delete "$PM2_APP_NAME" || true
  sleep 1
else
  echo "  (chưa có process ${PM2_APP_NAME})"
fi

echo "==> npm ci (root project)"
cd "$APP_DIR"
sudo -u "$APP_USER" -H npm ci

echo "==> Bổ sung khóa VAPID nếu thiếu (cần web-push sau npm ci)"
write_app_env "${APP_DIR}/.env"

echo "==> Build Adonis (node ace build)"
sudo -u "$APP_USER" -H node ace build

[[ -d "$APP_DIR/build" ]] || die "Build thất bại — không có thư mục build/"
[[ -f "$APP_DIR/build/bin/server.js" ]] || die "Build thiếu build/bin/server.js"

echo "==> npm ci --omit=dev trong build/"
cd "$APP_DIR/build"
if [[ -f package.json ]]; then
  sudo -u "$APP_USER" -H npm ci --omit=dev
fi

echo "==> Copy .env + JSON moderation vào build/"
cp -f "${APP_DIR}/.env" "${APP_DIR}/build/.env"
mkdir -p "${APP_DIR}/build/app/modules/moderation"

for f in vietnamese_vocab.json streets.normalized.json; do
  [[ -f "${APP_DIR}/app/modules/moderation/${f}" ]] || die "Thiếu source ${APP_DIR}/app/modules/moderation/${f}"
done

cp -f "${APP_DIR}"/app/modules/moderation/*.json "${APP_DIR}/build/app/modules/moderation/"

for f in vietnamese_vocab.json streets.normalized.json; do
  [[ -f "${APP_DIR}/build/app/modules/moderation/${f}" ]] || die "Copy JSON thất bại: build/.../${f}"
  echo "  OK ${f} ($(wc -c < "${APP_DIR}/build/app/modules/moderation/${f}") bytes)"
done

# Vite assets (metaFiles thường đã copy — kiểm tra lại)
if [[ ! -f "${APP_DIR}/build/public/assets/.vite/manifest.json" ]]; then
  if [[ -f "${APP_DIR}/public/assets/.vite/manifest.json" ]]; then
    echo "==> Copy public/assets vào build/ (manifest thiếu sau build)"
    mkdir -p "${APP_DIR}/build/public"
    cp -a "${APP_DIR}/public/assets" "${APP_DIR}/build/public/"
  else
    echo "WARNING: thiếu Vite manifest — UI có thể trắng CSS/JS"
  fi
fi

chown -R "${APP_USER}:${APP_USER}" "${APP_DIR}/build"

echo "==> Migration"
cd "$APP_DIR"
sudo -u "$APP_USER" -H env NODE_ENV=production node ace migration:run --force

echo "==> PM2 start (bản build đã đủ file)"
sudo -u "$APP_USER" -H pm2 start "$APP_DIR/ecosystem.config.cjs"
sudo -u "$APP_USER" -H pm2 save

echo "==> Healthcheck http://${APP_HOST}:${APP_PORT}/"
ok=0
for i in 1 2 3 4 5 6 7 8 9 10; do
  sleep 1
  code="$(curl -s -o /dev/null -w '%{http_code}' --max-time 3 "http://${APP_HOST}:${APP_PORT}/" || true)"
  echo "  thử ${i}: HTTP ${code}"
  if [[ "$code" =~ ^(200|302|303|401|403|404)$ ]]; then
    ok=1
    break
  fi
done

if [[ "$ok" -ne 1 ]]; then
  echo "ERROR: App không trả HTTP ổn định sau start."
  sudo -u "$APP_USER" -H pm2 status || true
  sudo -u "$APP_USER" -H pm2 logs "$PM2_APP_NAME" --err --lines 40 --nostream || true
  die "Healthcheck thất bại — xem log PM2 phía trên."
fi

# Không ghi đè nginx ở đây: certbot đã sửa file SSL; render lại sẽ mất HTTPS.
# Chỉ reload nếu nginx đang chạy (an toàn).
if systemctl is-active --quiet nginx; then
  nginx -t && systemctl reload nginx
  echo "Đã reload nginx (không ghi đè conf SSL)."
fi

echo
echo "========================================"
echo "DEPLOY APP XONG — ${PM2_APP_NAME}"
echo "URL: ${APP_URL}"
sudo -u "$APP_USER" -H pm2 status
echo "========================================"
