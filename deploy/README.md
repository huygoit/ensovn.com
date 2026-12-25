# Deploy VPS Enso — ensovn.com

Ubuntu 24.04 LTS. Stack: **Nginx** · **Certbot SSL** · **PostgreSQL** · **Node 24** · **PM2** · **cron**.

Code app: `/var/www/ensovn` (bạn tự `git pull` / `git clone`).  
Ảnh upload: `/var/lib/ensovn/storage` (giữ lại khi build lại).

## File quan trọng

| File | Mục đích |
|---|---|
| `deploy.properties.example` | Mẫu tham số — copy thành `deploy.properties` |
| `deploy.properties` | Bí mật thật (domain, DB, SMTP, VNPay…) — không commit |
| `setup-vps.sh` | Cài máy mới: nginx, postgres, node, pm2, SSL, thư mục app |
| `deploy-app.sh` | Sau khi pull code: build, migrate, cron, PM2 |
| `nginx/ensovn.conf.template` | Template host nginx |

## Lần đầu trên VPS mới

```bash
# 1) Copy folder deploy lên VPS
scp -r deploy root@YOUR_VPS_IP:/opt/ensovn-deploy

# 2) Điền tham số
ssh root@YOUR_VPS_IP
cd /opt/ensovn-deploy
cp deploy.properties.example deploy.properties
nano deploy.properties   # DOMAIN, DB_PASSWORD, SMTP, VNPay, APP_URL, ...

# 3) DNS: ensovn.com (và www nếu dùng) trỏ A record về IP VPS — bắt buộc trước SSL

# 4) Bootstrap
chmod +x setup-vps.sh deploy-app.sh
sudo bash setup-vps.sh

# 5) Pull code
sudo mkdir -p /var/www/ensovn
sudo chown -R ensovn:ensovn /var/www/ensovn
sudo -u ensovn git clone YOUR_GIT_REPO /var/www/ensovn
# nếu thư mục không trống: clone vào /tmp rồi rsync vào /var/www/ensovn

# 6) Lần đầu cần dữ liệu mẫu: đặt RUN_SEED=true trong deploy.properties
# 7) Build + migrate + PM2 + cron
sudo bash deploy-app.sh
```

Sau lần seed đầu: trả `RUN_SEED=false`, đăng nhập admin rồi đổi mật khẩu.

## Lần sau (cập nhật code)

```bash
cd /var/www/ensovn
sudo -u ensovn git pull
sudo bash /opt/ensovn-deploy/deploy-app.sh
```

## Checklist

- [x] Node ≥ 24
- [x] Nginx reverse proxy + upload 32m
- [x] SSL Let's Encrypt (`ensovn.com` và `www` nếu khai báo)
- [x] PostgreSQL user/db từ properties
- [x] `.env` đủ biến Enso (DB, mail, VNPay, Google, Turnstile, limiter, drive)
- [x] PM2 + autorestart + `pm2 save`
- [x] Cron `jobs:run` mỗi 15 phút
- [x] Storage upload ngoài `build/`
- [x] Copy `database/data/provinces.json` vào bản production
- [x] UFW 22/80/443

## Lưu ý

1. `APP_URL` phải là `https://ensovn.com` khi bật SSL (email, QR, VNPay return dùng biến này).
2. Production cần SMTP thật. Callback Google: `https://ensovn.com/oauth/google/callback`. VNPay return/IPN: `/payment/vnpay/return` và `/payment/vnpay/ipn`.
3. Certbot fail: kiểm tra DNS và cổng 80.
4. Log app: `sudo -u ensovn pm2 logs ensovn`
5. Log job: `/var/lib/ensovn/jobs.log`
6. Reload nginx: `sudo nginx -t && sudo systemctl reload nginx`
7. `deploy-app.sh` không ghi đè nginx khi đã có SSL. `render_nginx_conf` tự SKIP nếu đã có Let's Encrypt / listen 443.
8. `deploy-app.sh` tắt PM2 trước `ace build` vì build xoá `build/`.
9. Mất SSL: `sudo certbot --nginx -d ensovn.com -d www.ensovn.com --redirect`
10. Sao lưu định kỳ PostgreSQL và `/var/lib/ensovn/storage`.
