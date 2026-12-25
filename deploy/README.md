# Deploy VPS — Ubuntu 24.04 LTS

Stack: **Nginx** (reverse proxy + WebSocket) · **Certbot SSL** · **PostgreSQL** · **Node 24** · **PM2**

Code app: `/var/www/chatforhung` (bạn tự `git pull` / `git clone`).

## File quan trọng

| File | Mục đích |
|---|---|
| `deploy.properties.example` | Mẫu tham số — copy thành `deploy.properties` |
| `deploy.properties` | **Bí mật thật** (domain, DB password, APP_KEY…) — không commit |
| `setup-vps.sh` | Cài máy mới: nginx, postgres, node, pm2, SSL, thư mục app |
| `deploy-app.sh` | Sau khi pull code: build, migrate, PM2 reload |
| `nginx/chatforhung.conf.template` | Template host nginx |

## Lần đầu trên VPS mới

```bash
# 1) Copy folder deploy lên VPS
scp -r deploy root@YOUR_VPS_IP:/opt/chatforhung-deploy

# 2) Điền tham số
ssh root@YOUR_VPS_IP
cd /opt/chatforhung-deploy
cp deploy.properties.example deploy.properties
nano deploy.properties   # DOMAIN, SSL_EMAIL, DB_PASSWORD, APP_URL, ...

# 3) DNS: DOMAIN trỏ A record về IP VPS (bắt buộc trước khi bật SSL)

# 4) Bootstrap
chmod +x setup-vps.sh deploy-app.sh
sudo bash setup-vps.sh

# 5) Pull code (bạn tự làm)
sudo mkdir -p /var/www/chatforhung
sudo chown -R chatforhung:chatforhung /var/www/chatforhung
sudo -u chatforhung git clone YOUR_GIT_REPO /var/www/chatforhung
# hoặc git pull nếu đã có

# 6) Build + migrate + PM2
sudo bash deploy-app.sh
```

## Lần sau (cập nhật code)

```bash
cd /var/www/chatforhung
sudo -u chatforhung git pull
sudo bash /opt/chatforhung-deploy/deploy-app.sh
```

## Checklist không thiếu

- [x] Node ≥ 24 (engines trong package.json)
- [x] Nginx proxy HTTP + `/socket.io/` WebSocket
- [x] Free SSL Certbot
- [x] PostgreSQL user/db từ properties
- [x] `.env` sinh từ properties (APP_KEY, DB_*, APP_URL…)
- [x] PM2 + autorestart + `pm2 save`
- [x] UFW 22/80/443
- [x] Script deploy sau pull riêng (`deploy-app.sh`)

## Lưu ý

1. `APP_URL` phải là `https://DOMAIN` khi bật SSL (QR join link dùng biến này).
2. Nếu Certbot fail: kiểm tra DNS đã trỏ đúng IP chưa, port 80 mở chưa.
3. Log app: `sudo -u chatforhung pm2 logs chatforhung`
4. Reload nginx: `sudo nginx -t && sudo systemctl reload nginx`
5. **SSL an toàn:** `deploy-app.sh` **không** ghi đè nginx. `render_nginx_conf` tự **SKIP** nếu đã có Let's Encrypt / listen 443 (trừ `--force`).
6. `deploy-app.sh` **tắt PM2 trước khi `ace build`**: build xóa `build/` nếu PM2 còn chạy sẽ crash thiếu JSON/`.env`.
7. Sau khi Certbot mất SSL: `sudo certbot --nginx -d DOMAIN --redirect` (không chạy lại template HTTP).
