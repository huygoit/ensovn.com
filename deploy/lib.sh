#!/usr/bin/env bash
# Hàm dùng chung cho setup-vps.sh / deploy-app.sh (Enso — ensovn.com)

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

# Đọc KEY=VALUE. Giữ nguyên ký tự # trong giá trị (mật khẩu, secret).
load_properties() {
  if [[ ! -f "$PROPERTIES_FILE" ]]; then
    die "Không tìm thấy $PROPERTIES_FILE — copy từ deploy.properties.example rồi điền giá trị."
  fi

  set -a
  while IFS= read -r line || [[ -n "$line" ]]; do
    line="$(echo "$line" | sed -e 's/^[[:space:]]*//' -e 's/[[:space:]]*$//')"
    [[ -z "$line" ]] && continue
    [[ "$line" == \#* ]] && continue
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

  APP_USER="${APP_USER:-ensovn}"
  DB_HOST="${DB_HOST:-127.0.0.1}"
  DB_PORT="${DB_PORT:-5432}"
  NODE_ENV="${NODE_ENV:-production}"
  NODE_MAJOR="${NODE_MAJOR:-24}"
  ENABLE_SSL="${ENABLE_SSL:-true}"
  LOG_LEVEL="${LOG_LEVEL:-info}"
  SESSION_DRIVER="${SESSION_DRIVER:-cookie}"
  LIMITER_STORE="${LIMITER_STORE:-database}"
  DRIVE_DISK="${DRIVE_DISK:-fs}"
  TZ="${TZ:-UTC}"
  APP_NAME="${APP_NAME:-ensovn}"
  SSL_EMAIL="${SSL_EMAIL:-admin@${DOMAIN}}"
  WWW_DOMAIN="${WWW_DOMAIN:-}"
  STORAGE_DIR="${STORAGE_DIR:-/var/lib/ensovn/storage}"
  MAIL_MAILER="${MAIL_MAILER:-smtp}"
  MAIL_FROM_NAME="${MAIL_FROM_NAME:-Enso}"
  MAIL_FROM_ADDRESS="${MAIL_FROM_ADDRESS:-no-reply@${DOMAIN}}"
  SMTP_HOST="${SMTP_HOST:-}"
  SMTP_PORT="${SMTP_PORT:-587}"
  SMTP_USERNAME="${SMTP_USERNAME:-}"
  SMTP_PASSWORD="${SMTP_PASSWORD:-}"
  GOOGLE_CLIENT_ID="${GOOGLE_CLIENT_ID:-}"
  GOOGLE_CLIENT_SECRET="${GOOGLE_CLIENT_SECRET:-}"
  VNPAY_TMN_CODE="${VNPAY_TMN_CODE:-}"
  VNPAY_HASH_SECRET="${VNPAY_HASH_SECRET:-}"
  VNPAY_URL="${VNPAY_URL:-https://sandbox.vnpayment.vn/paymentv2/vpcpay.html}"
  TURNSTILE_SITE_KEY="${TURNSTILE_SITE_KEY:-}"
  TURNSTILE_SECRET_KEY="${TURNSTILE_SECRET_KEY:-}"
  RUN_SEED="${RUN_SEED:-false}"
  NGINX_SITE_NAME="${NGINX_SITE_NAME:-ensovn}"
}

server_names() {
  if [[ -n "${WWW_DOMAIN}" ]]; then
    echo "${DOMAIN} ${WWW_DOMAIN}"
  else
    echo "${DOMAIN}"
  fi
}

ensure_app_key() {
  if [[ -z "${APP_KEY:-}" ]]; then
    APP_KEY="$(openssl rand -base64 32 | tr -d '\n')"
    echo "Đã sinh APP_KEY mới (không lưu vào deploy.properties — ghi vào .env app)."
  fi
}

# Giữ APP_KEY cũ khi properties để trống, tránh mất session / cookie đã mã hoá
preserve_app_key_from_env() {
  local env_file="$1"
  if [[ -z "${APP_KEY:-}" && -f "$env_file" ]]; then
    local existing
    existing="$(grep -E '^APP_KEY=' "$env_file" | head -1 | cut -d= -f2- || true)"
    if [[ -n "$existing" ]]; then
      APP_KEY="$existing"
      echo "Giữ APP_KEY hiện có trong ${env_file}"
    fi
  fi
}

warn_production_secrets() {
  if [[ "${MAIL_MAILER}" == "smtp" && -z "${SMTP_HOST}" ]]; then
    echo "CẢNH BÁO: MAIL_MAILER=smtp nhưng SMTP_HOST trống — email đơn hàng / xác thực sẽ không gửi được."
  fi
  if [[ -z "${VNPAY_TMN_CODE}" || -z "${VNPAY_HASH_SECRET}" ]]; then
    echo "CẢNH BÁO: thiếu VNPAY_TMN_CODE / VNPAY_HASH_SECRET — thanh toán VNPay sẽ tắt."
  fi
  if [[ "${ENABLE_SSL}" == "true" && "${APP_URL}" != https://* ]]; then
    echo "CẢNH BÁO: ENABLE_SSL=true nhưng APP_URL=${APP_URL} chưa dùng https://"
  fi
}

write_app_env() {
  local target="$1"
  ensure_app_key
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

LIMITER_STORE=${LIMITER_STORE}
DRIVE_DISK=${DRIVE_DISK}

GOOGLE_CLIENT_ID=${GOOGLE_CLIENT_ID}
GOOGLE_CLIENT_SECRET=${GOOGLE_CLIENT_SECRET}

MAIL_MAILER=${MAIL_MAILER}
MAIL_FROM_NAME=${MAIL_FROM_NAME}
MAIL_FROM_ADDRESS=${MAIL_FROM_ADDRESS}
SMTP_HOST=${SMTP_HOST}
SMTP_PORT=${SMTP_PORT}
SMTP_USERNAME=${SMTP_USERNAME}
SMTP_PASSWORD=${SMTP_PASSWORD}

VNPAY_TMN_CODE=${VNPAY_TMN_CODE}
VNPAY_HASH_SECRET=${VNPAY_HASH_SECRET}
VNPAY_URL=${VNPAY_URL}

TURNSTILE_SITE_KEY=${TURNSTILE_SITE_KEY}
TURNSTILE_SECRET_KEY=${TURNSTILE_SECRET_KEY}
EOF
  chmod 640 "$target"
  chown "${APP_USER}:${APP_USER}" "$target" 2>/dev/null || true
  echo "Đã ghi $target"
}

render_nginx_conf() {
  local template="$SCRIPT_DIR/nginx/ensovn.conf.template"
  local out="/etc/nginx/sites-available/${NGINX_SITE_NAME}.conf"
  local enabled="/etc/nginx/sites-enabled/${NGINX_SITE_NAME}.conf"
  local force="${1:-}"
  local names
  names="$(server_names)"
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
    ln -sfn "$out" "$enabled"
    rm -f /etc/nginx/sites-enabled/default
    nginx -t
    systemctl reload nginx
    return 0
  fi

  if [[ -f "$out" ]]; then
    cp -a "$out" "${out}.bak.$(date +%Y%m%d%H%M%S)"
  fi

  sed \
    -e "s/__SERVER_NAMES__/${names}/g" \
    -e "s/__APP_HOST__/${APP_HOST}/g" \
    -e "s/__APP_PORT__/${APP_PORT}/g" \
    "$template" > "$out"

  ln -sfn "$out" "$enabled"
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
      max_memory_restart: '768M',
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

# Ảnh upload nằm ngoài build/ để ace build không xoá dữ liệu
ensure_storage() {
  mkdir -p "$STORAGE_DIR"
  chown -R "${APP_USER}:${APP_USER}" "$STORAGE_DIR"
  chmod 750 "$STORAGE_DIR"

  local build_storage="${APP_DIR}/build/storage"
  if [[ -d "$build_storage" && ! -L "$build_storage" ]]; then
    echo "Chuyển file upload cũ từ ${build_storage} sang ${STORAGE_DIR}"
    cp -a "${build_storage}/." "$STORAGE_DIR/" || true
    rm -rf "$build_storage"
  fi

  if [[ -d "${APP_DIR}/storage" && ! -L "${APP_DIR}/storage" ]]; then
    echo "Chuyển file upload cũ từ ${APP_DIR}/storage sang ${STORAGE_DIR}"
    cp -a "${APP_DIR}/storage/." "$STORAGE_DIR/" || true
    rm -rf "${APP_DIR}/storage"
  fi
}

link_build_storage() {
  ensure_storage
  mkdir -p "${APP_DIR}/build"
  ln -sfn "$STORAGE_DIR" "${APP_DIR}/build/storage"
  chown -h "${APP_USER}:${APP_USER}" "${APP_DIR}/build/storage"
  echo "Đã gắn ${APP_DIR}/build/storage → ${STORAGE_DIR}"
}

install_jobs_cron() {
  local cron_file="/etc/cron.d/ensovn-jobs"
  local node_bin
  node_bin="$(command -v node)"
  local log_file="/var/lib/ensovn/jobs.log"
  mkdir -p /var/lib/ensovn
  touch "$log_file"
  chown "${APP_USER}:${APP_USER}" "$log_file"

  cat > "$cron_file" <<EOF
# Việc định kỳ Enso: nhắc khô, giỏ bỏ quên, huỷ VNPay, báo có hàng, tồn thấp
SHELL=/bin/bash
PATH=/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin
*/15 * * * * ${APP_USER} cd ${APP_DIR}/build && ${node_bin} bin/console.js jobs:run >> ${log_file} 2>&1
EOF
  chmod 644 "$cron_file"
  echo "Đã cài cron ${cron_file} (mỗi 15 phút)"
}
