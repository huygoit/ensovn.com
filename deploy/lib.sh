#!/usr/bin/env bash
# Hàm dùng chung cho setup-vps.sh / deploy-app.sh

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROPERTIES_FILE="${PROPERTIES_FILE:-$SCRIPT_DIR/deploy.properties}"

die() {
  echo "ERROR: $*" >&2
  exit 1
}

need_root() {
  if [[ "${EUID}" -ne 0 ]]; then
    die "Chạy script bằng root (sudo)."
  fi
}

load_properties() {
  if [[ ! -f "$PROPERTIES_FILE" ]]; then
    die "Không tìm thấy $PROPERTIES_FILE — copy từ deploy.properties.example rồi điền giá trị."
  fi

  # shellcheck disable=SC1090
  set -a
  # Bỏ comment / dòng trống, export KEY=VALUE
  # shellcheck disable=SC2163
  while IFS= read -r line || [[ -n "$line" ]]; do
    line="${line%%#*}"
    line="$(echo "$line" | sed -e 's/^[[:space:]]*//' -e 's/[[:space:]]*$//')"
    [[ -z "$line" ]] && continue
    [[ "$line" != *=* ]] && continue
    key="${line%%=*}"
    val="${line#*=}"
    key="$(echo "$key" | sed -e 's/[[:space:]]*$//')"
    export "$key=$val"
  done < "$PROPERTIES_FILE"
  set +a

  : "${DOMAIN:?DOMAIN bắt buộc trong deploy.properties}"
  : "${APP_DIR:?APP_DIR bắt buộc}"
  : "${APP_PORT:?APP_PORT bắt buộc}"
  : "${APP_HOST:?APP_HOST bắt buộc}"
  : "${DB_USER:?DB_USER bắt buộc}"
  : "${DB_PASSWORD:?DB_PASSWORD bắt buộc}"
  : "${DB_DATABASE:?DB_DATABASE bắt buộc}"
  : "${APP_URL:?APP_URL bắt buộc}"
  : "${PM2_APP_NAME:?PM2_APP_NAME bắt buộc}"

  APP_USER="${APP_USER:-www-data}"
  DB_HOST="${DB_HOST:-127.0.0.1}"
  DB_PORT="${DB_PORT:-5432}"
  NODE_ENV="${NODE_ENV:-production}"
  NODE_MAJOR="${NODE_MAJOR:-24}"
  ENABLE_SSL="${ENABLE_SSL:-true}"
  LOG_LEVEL="${LOG_LEVEL:-info}"
  SESSION_DRIVER="${SESSION_DRIVER:-cookie}"
  TZ="${TZ:-UTC}"
  APP_NAME="${APP_NAME:-chat-moi-gioi}"
  SSL_EMAIL="${SSL_EMAIL:-admin@${DOMAIN}}"
}

ensure_app_key() {
  if [[ -z "${APP_KEY:-}" ]]; then
    APP_KEY="$(openssl rand -base64 32 | tr -d '\n')"
    echo "Đã sinh APP_KEY mới (không lưu vào deploy.properties — ghi vào .env app)."
  fi
}

# Giữ khóa VAPID cũ để máy đã đăng ký không bị mất thông báo đẩy
ensure_vapid_keys() {
  local env_file="${APP_DIR:-}/.env"
  if [[ -z "${VAPID_PUBLIC_KEY:-}" && -f "$env_file" ]]; then
    VAPID_PUBLIC_KEY="$(grep -E '^VAPID_PUBLIC_KEY=' "$env_file" | head -1 | cut -d= -f2- || true)"
    VAPID_PRIVATE_KEY="$(grep -E '^VAPID_PRIVATE_KEY=' "$env_file" | head -1 | cut -d= -f2- || true)"
    VAPID_SUBJECT="$(grep -E '^VAPID_SUBJECT=' "$env_file" | head -1 | cut -d= -f2- || true)"
  fi
  if [[ -z "${VAPID_PUBLIC_KEY:-}" || -z "${VAPID_PRIVATE_KEY:-}" ]]; then
    if command -v node >/dev/null 2>&1 && [[ -d "${APP_DIR:-}/node_modules/web-push" ]]; then
      local generated
      generated="$(cd "$APP_DIR" && node --input-type=module -e "import { generateVAPIDKeys } from 'web-push'; const k=generateVAPIDKeys(); process.stdout.write(k.publicKey+' '+k.privateKey)")"
      VAPID_PUBLIC_KEY="${generated%% *}"
      VAPID_PRIVATE_KEY="${generated##* }"
      echo "Đã sinh khóa VAPID mới cho Web Push."
    fi
  fi
  VAPID_SUBJECT="${VAPID_SUBJECT:-mailto:${SSL_EMAIL:-admin@localhost}}"
}

write_app_env() {
  local target="$1"
  ensure_app_key
  ensure_vapid_keys
  cat > "$target" <<EOF
TZ=${TZ}
PORT=${APP_PORT}
HOST=${APP_HOST}
NODE_ENV=${NODE_ENV}

LOG_LEVEL=${LOG_LEVEL}
APP_NAME=${APP_NAME}
APP_KEY=${APP_KEY}
APP_URL=${APP_URL}

SESSION_DRIVER=${SESSION_DRIVER}

DB_HOST=${DB_HOST}
DB_PORT=${DB_PORT}
DB_USER=${DB_USER}
DB_PASSWORD=${DB_PASSWORD}
DB_DATABASE=${DB_DATABASE}

VAPID_PUBLIC_KEY=${VAPID_PUBLIC_KEY:-}
VAPID_PRIVATE_KEY=${VAPID_PRIVATE_KEY:-}
VAPID_SUBJECT=${VAPID_SUBJECT:-mailto:admin@localhost}
EOF
  chmod 640 "$target"
  chown "${APP_USER}:${APP_USER}" "$target" 2>/dev/null || true
  echo "Đã ghi $target"
}

render_nginx_conf() {
  local template="$SCRIPT_DIR/nginx/chatforhung.conf.template"
  local out="/etc/nginx/sites-available/chatforhung.conf"
  local force="${1:-}"
  [[ -f "$template" ]] || die "Thiếu template nginx: $template"

  # Chặn ghi đè khi Certbot đã gắn SSL — template chỉ có HTTP, đè là mất 443
  local has_cert=0
  local has_ssl_conf=0
  [[ -f "/etc/letsencrypt/live/${DOMAIN}/fullchain.pem" ]] && has_cert=1
  if [[ -f "$out" ]] && grep -Eq 'listen\s+443|ssl_certificate' "$out"; then
    has_ssl_conf=1
  fi

  if [[ "$force" != "--force" && ( "$has_cert" -eq 1 || "$has_ssl_conf" -eq 1 ) ]]; then
    echo "SKIP nginx write: phát hiện SSL (cert=${has_cert}, conf443=${has_ssl_conf})."
    echo "  Giữ nguyên $out — không ghi đè Certbot."
    echo "  (Chỉ dùng render_nginx_conf --force khi cố ý reset HTTP.)"
    ln -sfn "$out" /etc/nginx/sites-enabled/chatforhung.conf
    rm -f /etc/nginx/sites-enabled/default
    nginx -t
    systemctl reload nginx
    return 0
  fi

  # Backup trước khi ghi (phòng khi --force)
  if [[ -f "$out" ]]; then
    cp -a "$out" "${out}.bak.$(date +%Y%m%d%H%M%S)"
  fi

  sed \
    -e "s/__DOMAIN__/${DOMAIN}/g" \
    -e "s/__APP_HOST__/${APP_HOST}/g" \
    -e "s/__APP_PORT__/${APP_PORT}/g" \
    "$template" > "$out"

  ln -sfn "$out" /etc/nginx/sites-enabled/chatforhung.conf
  # Tắt default nếu còn
  rm -f /etc/nginx/sites-enabled/default
  nginx -t
  systemctl reload nginx
  echo "Đã cấu hình nginx: $out"
}

write_pm2_ecosystem() {
  local out="$APP_DIR/ecosystem.config.cjs"
  cat > "$out" <<EOF
module.exports = {
  apps: [
    {
      name: '${PM2_APP_NAME}',
      cwd: '${APP_DIR}/build',
      script: 'bin/server.js',
      instances: 1,
      exec_mode: 'fork',
      autorestart: true,
      max_memory_restart: '512M',
      // Tránh restart giữa chừng khi deploy đang ghi build/
      min_uptime: '5s',
      max_restarts: 10,
      kill_timeout: 5000,
      env: {
        NODE_ENV: 'production',
        PORT: '${APP_PORT}',
        HOST: '${APP_HOST}',
      },
    },
  ],
}
EOF
  chown "${APP_USER}:${APP_USER}" "$out" 2>/dev/null || true
  echo "Đã ghi $out"
}
