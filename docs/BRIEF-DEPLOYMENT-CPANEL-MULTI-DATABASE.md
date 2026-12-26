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

- Saat `TenantCreated` event, pipeline `CreateDatabase` + `MigrateDatabase` berjalan
  sinkron (`shouldBeQueued(false)`), diikuti pembuatan domain yang memicu `DomainCreated`.
- Di shared hosting cPanel, user MySQL biasa **tidak memiliki privilege SQL `CREATE DATABASE`
  maupun `DROP DATABASE`**, dan nama database wajib memakai prefix akun cPanel
  (`<cpuser>_...`) tanpa karakter tanda hubung (`-`). Oleh karena itu, proyek ini
  menyediakan `CpanelService` + `CpanelMySQLDatabaseManager` + listener `CreateCpanelSubdomain`
  / `DeleteCpanelSubdomain` yang memanggil **cPanel UAPI** (`Mysql::create_database`,
  `Mysql::set_privileges_on_database`, `Mysql::delete_database`, `SubDomain::addsubdomain`,
  `SubDomain::delsubdomain`) secara otomatis saat `CPANEL_ENABLED=true`.

## 2. Prasyarat (go/no-go)

| Syarat                   | Kriteria                                                                                                     |
| ------------------------ | ------------------------------------------------------------------------------------------------------------ |
| PHP                      | >= 8.4 (sesuai `docs/FASE-0-CHECKLIST.md`; composer membutuhkan `^8.3`)                                      |
| Ekstensi PHP             | `pdo_mysql`, `mbstring`, `openssl`, `tokenizer`, `xml`, `ctype`, `bcmath`, `fileinfo`, `gd` (atau `imagick`) |
| Composer                 | tersedia di server (atau via SSH)                                                                            |
| Node.js + npm            | untuk build frontend (`npm run build`)                                                                       |
| MySQL/MariaDB            | via cPanel; kuota database cukup (central + 1 per tenant)                                                    |
| Wildcard subdomain + SSL | `*.domainutama` didukung (subdomain tenant)                                                                  |
| Proses background        | Tidak persisten di shared hosting → scheduler & queue via cron                                               |

## 3. Langkah deployment

### 3.1 Persiapan akun & domain

1. Buat akun cPanel (paket shared hosting) dan pilih domain utama (mis. domain
   `.id` / domain kustom). Verifikasi ulang semua prasyarat Bagian 2.
2. Domain utama (central) dan wildcard `*.domainutama` harus didukung DNS + SSL.

### 3.2 Database MySQL & API Token cPanel (multi-database + subdomain otomatis)

1. Buat database MySQL central (mis. `<cpuser>_tokosaas`) dan user MySQL
   (mis. `<cpuser>_app`) via cPanel (**Databases → MySQL Databases**), lalu berikan
   `ALL PRIVILEGES` user tersebut ke database central.
2. Buat API Token di cPanel (**Security → Manage API Tokens → Create**), simpan token-nya
   untuk diisi ke `CPANEL_API_TOKEN` di `.env`.
3. Saat `CPANEL_ENABLED=true`, setiap kali toko/tenant baru dibuat (baik saat registrasi
   maupun dari dashboard):
    - Database tenant dibuat otomatis melalui UAPI `Mysql::create_database` dengan format
      `<cpuser>_t_<32hex_uuid>` (tanpa tanda hubung, <= 64 karakter), lalu user `DB_USERNAME`
      otomatis diberi `ALL PRIVILEGES` via `Mysql::set_privileges_on_database`.
    - Subdomain `<slug>.<root_domain>` dibuat otomatis di cPanel melalui UAPI
      `SubDomain::addsubdomain` mengarah ke folder `public` aplikasi Laravel (dan dihapus
      otomatis via `SubDomain::delsubdomain` saat toko dihapus atau redirect 30 hari kedaluwarsa).
4. Simpan DB name, DB username, DB password, cPanel username, dan cPanel API token untuk `.env`.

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
DB_DATABASE=<cpuser>_tokosaas
DB_USERNAME=<user mysql dari 3.2>
DB_PASSWORD=<password dari 3.2>

CPANEL_ENABLED=true
CPANEL_DRIVER=auto                   # auto: pakai /usr/bin/uapi lokal bila tersedia, lalu fallback HTTPS
CPANEL_HOST=cpanel.domainutama       # atau hostname server dari URL login cPanel (mis. srv12.hosting.com)
CPANEL_PORT=443                      # gunakan 443 via cpanel.<domain> bila port 2083 diblokir firewall CSF, atau 2083 untuk hostname langsung
CPANEL_USERNAME=<username login cPanel>
CPANEL_API_TOKEN=<API token dari Security -> Manage API Tokens>
CPANEL_VERIFY_SSL=false              # ubah ke true jika sertifikat SSL CPANEL_HOST valid
CPANEL_MANAGE_SUBDOMAINS=true        # otomatis buat/hapus subdomain di cPanel
CPANEL_ROOT_DOMAIN=domainutama       # opsional; default mengikuti host APP_URL
CPANEL_SUBDOMAIN_DOCROOT=            # kosongkan agar otomatis memakai folder public/ Laravel (atau isi mis. public_html/public sesuai Document Root domain utama)
```

Verifikasi konfigurasi UAPI langsung dari terminal cPanel:

```bash
php artisan tenancy:cpanel-check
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
