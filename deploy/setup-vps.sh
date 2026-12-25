#!/usr/bin/env bash
# =============================================================================
# Bootstrap VPS Ubuntu 24.04 LTS cho Enso (ensovn.com)
# - Nginx + free SSL (Certbot)
# - PostgreSQL
# - Node.js + PM2
# - Thư mục code /var/www/ensovn (chưa clone — bạn tự pull)
# - Thư mục ảnh upload /var/lib/ensovn/storage
#
# Cách dùng:
#   1) Copy cả folder deploy/ lên VPS, ví dụ /opt/ensovn-deploy
#   2) cp deploy.properties.example deploy.properties && nano deploy.properties
#   3) sudo bash setup-vps.sh
# =============================================================================

source "$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)/lib.sh"

need_root
load_properties

echo "==> [1/8] Cập nhật apt + gói hệ thống"
export DEBIAN_FRONTEND=noninteractive
apt-get update -y
apt-get upgrade -y
apt-get install -y \
  ca-certificates curl gnupg git build-essential cron \
  nginx ufw openssl \
  postgresql postgresql-contrib \
  certbot python3-certbot-nginx

echo "==> [2/8] Cài Node.js ${NODE_MAJOR}.x"
if ! command -v node >/dev/null 2>&1 || [[ "$(node -v | sed 's/^v//' | cut -d. -f1)" -lt "$NODE_MAJOR" ]]; then
  curl -fsSL "https://deb.nodesource.com/setup_${NODE_MAJOR}.x" | bash -
  apt-get install -y nodejs
fi
node -v
npm -v

echo "==> [3/8] Cài PM2 global"
npm install -g pm2
pm2 -v

echo "==> [4/8] Tạo user ${APP_USER} + thư mục app ${APP_DIR}"
mkdir -p "$APP_DIR"
mkdir -p /var/www/certbot
mkdir -p /var/lib/ensovn
if ! id "$APP_USER" >/dev/null 2>&1; then
  useradd --create-home --shell /bin/bash "$APP_USER"
fi
chown -R "${APP_USER}:${APP_USER}" "$APP_DIR"
ensure_storage
APP_HOME="$(getent passwd "$APP_USER" | cut -d: -f6)"
mkdir -p "${APP_HOME}/.npm-global"
chown -R "${APP_USER}:${APP_USER}" "$APP_HOME"

echo "==> [5/8] PostgreSQL — tạo role + database"
systemctl enable --now postgresql
DB_PASSWORD_ESC="${DB_PASSWORD//\'/\'\'}"
sudo -u postgres psql -v ON_ERROR_STOP=1 <<SQL
DO \$\$
BEGIN
  IF NOT EXISTS (SELECT FROM pg_roles WHERE rolname = '${DB_USER}') THEN
    CREATE ROLE ${DB_USER} LOGIN PASSWORD '${DB_PASSWORD_ESC}';
  ELSE
    ALTER ROLE ${DB_USER} WITH LOGIN PASSWORD '${DB_PASSWORD_ESC}';
  END IF;
END
\$\$;

SELECT 'CREATE DATABASE ${DB_DATABASE} OWNER ${DB_USER}'
WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = '${DB_DATABASE}')\gexec

GRANT ALL PRIVILEGES ON DATABASE ${DB_DATABASE} TO ${DB_USER};
SQL
sudo -u postgres psql -d "$DB_DATABASE" -v ON_ERROR_STOP=1 <<SQL
GRANT ALL ON SCHEMA public TO ${DB_USER};
ALTER SCHEMA public OWNER TO ${DB_USER};
SQL
echo "DB sẵn sàng: ${DB_DATABASE} / user ${DB_USER}"

echo "==> [6/8] Nginx site (HTTP trước — Certbot nâng HTTPS sau)"
render_nginx_conf

echo "==> [7/8] Firewall UFW (22/80/443)"
ufw allow OpenSSH
ufw allow 'Nginx Full'
ufw --force enable || true
ufw status || true

echo "==> [8/8] SSL Let's Encrypt"
if [[ "${ENABLE_SSL}" == "true" ]]; then
  CERTBOT_DOMAINS=(-d "$DOMAIN")
  if [[ -n "${WWW_DOMAIN}" ]]; then
    CERTBOT_DOMAINS+=(-d "$WWW_DOMAIN")
  fi
  certbot --nginx \
    "${CERTBOT_DOMAINS[@]}" \
    --non-interactive \
    --agree-tos \
    -m "$SSL_EMAIL" \
    --redirect \
    || die "Certbot thất bại. Kiểm tra DNS ${DOMAIN} (và www nếu có) đã trỏ về IP VPS chưa."
  systemctl reload nginx
else
  echo "ENABLE_SSL=false — bỏ qua Certbot."
fi

write_app_env "${SCRIPT_DIR}/generated.env"
echo "(Tham chiếu) ${SCRIPT_DIR}/generated.env — deploy-app.sh sẽ copy vào ${APP_DIR}/.env"
warn_production_secrets

APP_HOME="$(getent passwd "$APP_USER" | cut -d: -f6)"
sudo -u "$APP_USER" -H pm2 startup systemd -u "$APP_USER" --hp "$APP_HOME" 2>/tmp/pm2-startup.out | tee /tmp/pm2-startup.out || true
STARTUP_CMD="$(grep -E 'sudo.*pm2' /tmp/pm2-startup.out | tail -1 || true)"
if [[ -n "$STARTUP_CMD" ]]; then
  eval "$STARTUP_CMD" || true
fi

cat <<EOF

========================================
SETUP VPS XONG — ensovn.com
========================================
Domain     : ${DOMAIN} ${WWW_DOMAIN}
App dir    : ${APP_DIR}  (trống — sẵn sàng git clone)
Storage    : ${STORAGE_DIR}
App listen : ${APP_HOST}:${APP_PORT}
DB         : ${DB_DATABASE} @ ${DB_HOST}:${DB_PORT}
SSL        : ${ENABLE_SSL}
Env mẫu    : ${SCRIPT_DIR}/generated.env

Bước tiếp theo (bạn tự pull code):
  1) sudo -u ${APP_USER} git clone <repo> ${APP_DIR}
     (nếu thư mục không trống: clone vào /tmp rồi rsync vào ${APP_DIR})
  2) Điền SMTP / VNPay / Google / Turnstile vào deploy.properties nếu chưa có
  3) Lần đầu có dữ liệu mẫu: đặt RUN_SEED=true rồi chạy deploy-app.sh, sau đó trả về false
  4) sudo bash ${SCRIPT_DIR}/deploy-app.sh
  5) Mở ${APP_URL}

Lưu ý:
  - Điền APP_KEY vào deploy.properties nếu muốn cố định giữa các lần deploy.
  - Cron jobs:run sẽ được cài khi chạy deploy-app.sh.
========================================
EOF
