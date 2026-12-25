#!/usr/bin/env bash
# =============================================================================
# Deploy / cập nhật Enso sau khi đã git pull vào APP_DIR
# - Tắt PM2 TRƯỚC khi build (ace build xoá build/)
# - npm ci + ace build
# - Giữ ảnh upload ở STORAGE_DIR
# - Migration + cron jobs:run + PM2 start + healthcheck
#
# Cách dùng (trên VPS, sau khi pull code):
#   sudo bash /opt/ensovn-deploy/deploy-app.sh
# =============================================================================

source "$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)/lib.sh"

need_root
load_properties

[[ -d "$APP_DIR" ]] || die "Chưa có thư mục $APP_DIR — pull code trước."
[[ -f "$APP_DIR/package.json" ]] || die "Không thấy package.json trong $APP_DIR — git pull chưa đúng?"
grep -q '"name": "ensovn"' "$APP_DIR/package.json" || die "package.json không phải app ensovn — kiểm tra APP_DIR."

echo "==> Đồng bộ ownership ${APP_USER}"
chown -R "${APP_USER}:${APP_USER}" "$APP_DIR"

echo "==> Ghi .env production"
preserve_app_key_from_env "${APP_DIR}/.env"
write_app_env "${APP_DIR}/.env"
write_pm2_ecosystem
warn_production_secrets

# Giữ file upload trước khi ace build xoá build/
ensure_storage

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

echo "==> Build Adonis (node ace build)"
sudo -u "$APP_USER" -H node ace build

[[ -d "$APP_DIR/build" ]] || die "Build thất bại — không có thư mục build/"
[[ -f "$APP_DIR/build/bin/server.js" ]] || die "Build thiếu build/bin/server.js"
[[ -f "$APP_DIR/build/bin/console.js" ]] || die "Build thiếu build/bin/console.js"

echo "==> npm ci --omit=dev trong build/"
cd "$APP_DIR/build"
if [[ -f package.json ]]; then
  sudo -u "$APP_USER" -H npm ci --omit=dev
fi

echo "==> Copy .env vào build/ + gắn storage"
cp -f "${APP_DIR}/.env" "${APP_DIR}/build/.env"
chmod 640 "${APP_DIR}/build/.env"
chown "${APP_USER}:${APP_USER}" "${APP_DIR}/build/.env"
link_build_storage

# LocationService đọc file này lúc boot — thiếu là app không lên
if [[ ! -f "${APP_DIR}/build/database/data/provinces.json" ]]; then
  [[ -f "${APP_DIR}/database/data/provinces.json" ]] || die "Thiếu database/data/provinces.json"
  echo "==> Copy database/data/provinces.json vào build/"
  mkdir -p "${APP_DIR}/build/database/data"
  cp -f "${APP_DIR}/database/data/provinces.json" "${APP_DIR}/build/database/data/provinces.json"
fi
[[ -f "${APP_DIR}/build/database/data/provinces.json" ]] || die "Build thiếu database/data/provinces.json"

if [[ ! -f "${APP_DIR}/build/public/assets/.vite/manifest.json" ]]; then
  if [[ -f "${APP_DIR}/public/assets/.vite/manifest.json" ]]; then
    echo "==> Copy public/assets vào build/ (manifest thiếu sau build)"
    mkdir -p "${APP_DIR}/build/public"
    cp -a "${APP_DIR}/public/assets" "${APP_DIR}/build/public/"
  else
    echo "WARNING: thiếu Vite manifest — UI có thể trắng CSS/JS"
  fi
fi

# Inertia SSR đọc manifest này lúc boot production
if [[ ! -f "${APP_DIR}/build/public/assets/server/.vite/manifest.json" ]]; then
  if [[ -f "${APP_DIR}/public/assets/server/.vite/manifest.json" ]]; then
    echo "==> Copy public/assets/server vào build/ (SSR manifest thiếu sau build)"
    mkdir -p "${APP_DIR}/build/public/assets"
    cp -a "${APP_DIR}/public/assets/server" "${APP_DIR}/build/public/assets/"
  else
    die "Thiếu SSR manifest public/assets/server/.vite/manifest.json — kiểm tra serverEntryPoints trong vite.config.ts"
  fi
fi

chown -R "${APP_USER}:${APP_USER}" "${APP_DIR}/build"
# Symlink storage phải giữ đích ngoài build/
chown -h "${APP_USER}:${APP_USER}" "${APP_DIR}/build/storage"
chown -R "${APP_USER}:${APP_USER}" "$STORAGE_DIR"

echo "==> Migration"
cd "$APP_DIR/build"
sudo -u "$APP_USER" -H env NODE_ENV=production node bin/console.js migration:run --force

if [[ "${RUN_SEED}" == "true" ]]; then
  echo "==> Seed dữ liệu mẫu (RUN_SEED=true)"
  echo "    Seeder tạo admin mặc định và dữ liệu demo. Tắt RUN_SEED sau lần đầu."
  sudo -u "$APP_USER" -H env NODE_ENV=production node bin/console.js db:seed
fi

echo "==> Cài cron việc định kỳ"
install_jobs_cron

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
