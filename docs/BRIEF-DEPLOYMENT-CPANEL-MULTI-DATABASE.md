# Brief: Deploy ke cPanel dengan Multi-Database MySQL

> Status: DRAFT — lengkap untuk deployment; siap dieksekusi setelah keputusan Fase 0 (lihat `docs/FASE-0-CHECKLIST.md` Bagian A). Terakhir diperbarui: 26 Desember 2026
> Terkait: `docs/BRIEF-SAAS-TOK-ONLINE.md` Bagian 4.2 (mode multi-database: 1 tenant = 1 database)

---

## 1. Konteks

Aplikasi Tokosaas: Laravel 13 + Inertia/React + **Tenancy for Laravel v4** dengan mode
**multi-database** (setiap tenant = 1 database MySQL, nama `tenant<tenant_key>`).
Prasyarat hosting (PHP version, ekstensi, wildcard subdomain, kuota database) sudah
dikunci di `docs/FASE-0-CHECKLIST.md` Bagian A — deployment ini membutuhkan syarat
tersebut.

Catatan arsitektur yang mempengaruhi langkah:

- Saat `TenantCreated` event, job `CreateDatabase` + `MigrateDatabase` ter-dispatch
  (queued). Artinya **butuh queue worker** (cron `queue:work --once`) agar database
  dan migrasi tenant terbentuk saat tenant baru dibuat.
- Dengan manager MySQL standar (default, bukan `PermissionControlledMySQLDatabaseManager`),
  tenant connection memakai kredensial user MySQL yang sama dengan central, dan
  `CREATE DATABASE` dijalankan melalui koneksi central. User DB harus punya
  privilege CREATE/DROP + akses ke database tenant (mis. GRANT ALL ON `tenant%`.*),
  **atau** aktifkan `PermissionControlledMySQLDatabaseManager` (sudah tersedia di
  `config/tenancy.php` sebagai komentar).

## 2. Prasyarat (go/no-go)

| Syarat | Kriteria |
|---|---|
| PHP | >= 8.4 (sesuai `docs/FASE-0-CHECKLIST.md`; composer membutuhkan `^8.3`) |
| Ekstensi PHP | `pdo_mysql`, `mbstring`, `openssl`, `tokenizer`, `xml`, `ctype`, `bcmath`, `fileinfo`, `gd` (atau `imagick`) |
| Composer | tersedia di server (atau via SSH) |
| Node.js + npm | untuk build frontend (`npm run build`) |
| MySQL/MariaDB | via cPanel; kuota database cukup (central + 1 per tenant) |
| Wildcard subdomain + SSL | `*.domainutama` didukung (subdomain tenant) |
| Proses background | Tidak persisten di shared hosting → scheduler & queue via cron |

## 3. Langkah deployment

### 3.1 Persiapan akun & domain

1. Buat akun cPanel (paket shared hosting) dan pilih domain utama (mis. domain
   `.id` / domain kustom). Verifikasi ulang semua prasyarat Bagian 2.
2. Domain utama (central) dan wildcard `*.domainutama` harus didukung DNS + SSL.

### 3.2 Database MySQL (multi-database)

1. Buat database MySQL central (mis. `saas_online_store`) via cPanel (MySQL →
   Create Database).
2. Catatan privilege (pilih salah satu):
   - **Pilihan A (default)**: gunakan user MySQL yang sama untuk central dan tenant
     (kredensial `.env`). Pastikan user memiliki privilege `CREATE`, `DROP`
     (untuk `CREATE DATABASE tenant...` via koneksi central) dan akses ke database
     tenant, mis. GRANT ALL ON `tenant%`.* TO 'user'@'localhost';
   - **Pilihan B**: aktifkan `PermissionControlledMySQLDatabaseManager` di
     `config/tenancy.php` (`'mysql' => PermissionControlledMySQLDatabaseManager::class`)
     sehingga stancl membuat user per tenant beserta grant-nya.
3. Simpan DB name, username, password untuk `.env`.

### 3.3 File & `.env`

1. Siapkan repo di server (git/cPanel Git, rsync via SSH, atau upload manual).
   Jangan commit `.env` (sudah gitignored).
2. Buat `.env` production dari `.env.example`, lalu set:

```
APP_ENV=production
APP_DEBUG=false
APP_URL=https://domainutama        # domain pusat (membaca config/tenancy.php central_domains)
DB_CONNECTION=mysql
DB_HOST=localhost                    # socket cPanel (atau 127.0.0.1)
DB_PORT=3306
DB_DATABASE=saas_online_store
DB_USERNAME=<user mysql dari 3.2>
DB_PASSWORD=<password dari 3.2>
```

3. `php artisan key:generate`, ganti kredensial Mailtrap di `.env` dengan SMTP
   transaksional (Brevo/Mailgun) + atur SPF/DKIM/DMAAD.
4. Jangan pakai Redis (cache/session/queue = database, sudah dipakai proyek ini).

### 3.4 Build & migrasi central

1. `composer install --no-dev --optimize-autoloader`
2. `npm install && npm run build` (frontend Inertia → `public/build`)
3. `php artisan migrate --force` (migrasi central: users, tenants, domains, stores, dll)
4. Opsi seed contoh: `php artisan db:seed` → membuat contoh toko + tenant (menghasilkan
   database tenant pertama)

### 3.5 Verifikasi multi-database

Setelah tenant baru dibuat (mis. lewat seed atau register → buat toko):

- [ ] Database tenant terbentuk: nama `tenant<tenant_key>` (prefix `tenant` dari
      `tenancy.database.prefix`)
- [ ] Migrations tenant (`database/migrations/tenant`) terjalankan (job `MigrateDatabase`)
- [ ] Setiap tenant punya database terpisah: `SHOW DATABASES;`
- [ ] Data antar tenant terisolasi (cek `tests/Feature/TenancyTest.php`)

### 3.6 Routing, SSL, dan wildcard

1. Document root → folder proyek (folder berisi `artisan`/`public/`). Pastikan
   `public/`, `storage/`, `bootstrap/cache/` writable.
2. SSL wildcard via cPanel AutoSSL untuk `*.domainutama` (subdomain tenant tercover).
3. DNS: domain utama + wildcard `*.domainutama` (Cloudflare, dll). Catatan: brief
   custom domain per tenant (lihat `docs/BRIEF-CUSTOM-DOMAIN-PER-TENANT.md`) adalah
   task terpisah.

### 3.7 Scheduler & queue (cPanel shared: proses tidak persisten)

Tambahkan cron jobs di cPanel (Advanced → Cron Jobs):

- Scheduler: `* * * * * php /path/ke/proyek/artisan schedule:run`
  (jadwal: `billing:process` tiap 5 menit, `backup:run` harian pukul 02:00,
  `backup:restore-test` minggal 03:00, `monitor:errors` tiap 5 menit — lihat
  `routes/console.php`)
- Queue worker: `* * * * * php /path/ke/proyek/artisan queue:work --once`

### 3.8 Verifikasi end-to-end

- [ ] `https://domainutama/` → welcome (central domain)
- [ ] Registrasi/login pemilik berfungsi
- [ ] Buat toko → tenant + database tenant terbentuk (butuh queue worker)
- [ ] Subdomain tenant (`{slug}.domainutama`) terbuka dengan SSL valid
- [ ] Storefront tenant responsif; checkout keranjang berjalan
- [ ] Scheduler jalan (billing:process, backup:run, monitor:check)
- [ ] Backup per database berjalan (command `backup:run`) dan restore uji lolos

## 4. Catatan operasional

- Per-tenant DB bisa di-backup masing-masing (konfigurasi `BACKUP_*` di `.env`,
  command `backup:run` / `backup:restore-test`).
- Jangan hardcode kredensial cPanel di kode; simpan hanya di `.env` server.
- Hindari ketergantungan khusus cPanel di luar provisioning subdomain/SSL supaya
  bisa dipindah ke VPS nanti.

## 5. Checklist deploy (ringkas)

- [ ] Akun cPanel + domain utama + wildcard subdomain + SSL (Fase 0 terverifikasi)
- [ ] Database central + user MySQL dengan privilege yang dibutuhkan (Bagian 3.2)
- [ ] `.env` production benar (APP_URL, DB_*, MAIL_*, APP_DEBUG=false)
- [ ] `composer install --no-dev --optimize-autoloader` OK
- [ ] `npm run build` OK → `public/build`
- [ ] `php artisan migrate --force` OK
- [ ] Seed contoh OK (opsional)
- [ ] Cron scheduler + `queue:work --once` aktif
- [ ] Verifikasi: central, subdomain tenant, isolasi tenant, backup
