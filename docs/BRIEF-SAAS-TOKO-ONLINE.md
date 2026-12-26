# Brief Produk: SaaS Toko Online Berbasis Subdomain

> Dokumen perencanaan produk & pengembangan. Status: DRAFT — sudah DIPUTUSKAN: 1 toko = 1 tenant, multi-database (1 tenant = 1 database), 1 toko per akun, trial 7 hari + grace 3 hari, pembayaran MVP manual transfer, domain utama .id (nama menyusul), ganti subdomain dengan redirect 30 hari, reCAPTCHA fail-closed. Satu keputusan tersisa di Bagian 12 (#8 pembayaran pembeli) menunggu konfirmasi sebelum Fase 1.
> Terakhir diperbarui: 13 Desember 2026

---

## 1. Ringkasan Produk

Platform SaaS yang memungkinkan pemilik usaha (UMKM) membuka toko online sendiri dalam hitungan menit:

- Setiap pengguna yang register **otomatis mendapatkan subdomain** dari domain utama platform, misalnya `tokoberkah.domainutama.com`, dan subdomain bisa **dicustom** oleh pemilik.
- Pemilik mengelola toko dari dashboard central: produk, kategori, pesanan, dan langganan.
- Pembeli mengakses toko melalui subdomain tersebut: melihat etalase, memasukkan produk ke keranjang, dan checkout tanpa perlu membuat akun.
- Model bisnis: **langganan Rp19.900/bulan** untuk paket Standar (satu paket dulu saat MVP).
- Login pemilik toko: email/password dan **Google**. Formulir publik dilindungi **reCAPTCHA**.
- Hosting target: **cPanel shared hosting** (murah, sesuai pasar UMKM), dengan arsitektur yang tetap bisa dipindah ke VPS nanti.

Nilai jual: "Punya toko online sendiri hari ini juga, tanpa ribet teknis, Rp19.900/bulan."

## 2. Kondisi Proyek Saat Ini

| Komponen              | Status                                                                      | Catatan                                                      |
| --------------------- | --------------------------------------------------------------------------- | ------------------------------------------------------------ |
| Framework             | Laravel 13 + Inertia/React + MySQL/MariaDB                                  | PHP 8.5 lokal; target production di cPanel                   |
| Autentikasi           | ✅ Fortify: register, login, verifikasi email, reset password, 2FA, passkey | Belum ada Google login & reCAPTCHA                           |
| SaaS tenancy          | ✅ Tenancy for Laravel v4 terinstall (multi-database demo)                  | 2 tenant contoh sudah dibuat & terverifikasi terisolasi      |
| Kelola toko (central) | ✅ CRUD toko, kategori, produk per user (di database central)               | Storefront publik masih path `/toko/{slug}`, bukan subdomain |
| Storefront publik     | ✅ Etalase, pencarian, filter kategori, detail produk                       | Belum ada keranjang/checkout/order                           |
| Billing langganan     | ❌ Belum ada                                                                | Perlu dibangun di Fase 5                                     |
| Admin platform        | ❌ Belum ada                                                                | Perlu dibangun di Fase 6                                     |
| Proses kualitas       | ✅ Pest/PHPStan/Pint; security diff-review wajib tiap selesai fitur         | Diatur di `AGENTS.md`                                        |

**Implikasi:** fondasi sudah setengah jalan. Pekerjaan terbesar adalah (a) menyatukan konsep "toko" (sekarang baris di database central) dengan "tenant" tenancy, dan (b) membangun transaksi + billing.

## 3. Model Bisnis & Harga

- **Paket Standar: Rp19.900 / bulan** per toko (per tenant).
- Siklus: daftar → **trial 7 hari gratis** (fitur penuh) → berlangganan berbayar → pengingat jatuh tempo → **grace period 3 hari** (toko masih bisa diakses, banner "langganan berakhir" di dashboard pemilik) → **suspended** (subdomain menampilkan halaman "toko nonaktif", data tetap disimpan 30 hari) → data dihapus atas permintaan/manual review bila tidak diperpanjang.
- Pembayaran langganan **MVP: transfer manual + konfirmasi admin** (keputusan Fase 0: gateway belum dipilih). Target berikutnya payment gateway Indonesia dengan prioritas **QRIS** (biaya MDR berbasis persen, kecil untuk tiket Rp19.900); VA bank umumnya memakai flat fee per transaksi yang relatif besar dibanding harga paket — sediakan sebagai pelengkap, bukan utama. _Cek tarif terkini masing-masing provider sebelum final._
- Target margin: biaya hosting cPanel dibagi ribuan tenant; biaya per tenant didominasi storage foto produk dan email transaksional. Paket Standar sebaiknya membatasi hal yang boros sumber daya (kuota storage foto, jumlah toko per akun — lihat Bagian 11).
- Pajak & legalitas: siapkan halaman Syarat & Ketentuan, Kebijakan Privasi (UU PDP), dan konsultasikan kewajiban pajak (PPN dari luar negeri vs dalam negeri tergantung badan usaha) sebelum launch berbayar.

## 4. Keputusan Arsitektur Kunci

### 4.1 Satu Toko = Satu Tenant — DIPUTUSKAN ✅

Definisi produk: **1 toko yang dibuat user = 1 tenant tenancy = 1 subdomain = 1 langganan Rp19.900.**

Akun pemilik berada di **central** (satu akun bisa memiliki beberapa toko/tenant, semua dikelola dari dashboard central). Yang tinggal di tenant adalah data toko itu sendiri: katalog, pesanan, dan sesi pembeli.

### 4.2 Mode Tenancy: Multi-database (1 Tenant = 1 Database) — DIPUTUSKAN ✅

Tenancy for Laravel mendukung keduanya. **Keputusan: multi-database — setiap tenant memiliki database MySQL sendiri** (persis seperti instalasi Tenancy v4 saat ini dan demo Fase 1). Konsekuensinya untuk cPanel shared hosting harus diakui dan dikelola sejak Fase 0:

| Aspek                          | Multi-database (**DIPILIH**)                                                          | Single-database (alternatif, tidak dipilih)                                  |
| ------------------------------ | ------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| Isolasi data                   | Sangat kuat (lintas tenant mustahil di level SQL)                                     | Bergantung disiplin query: global scope `tenant_id` + policy di setiap jalur |
| Kuota database cPanel          | **1 database MySQL per tenant** — paket shared murah sering membatasi jumlah database | 1 database total untuk semua tenant                                          |
| Backup/restore                 | Per database (banyak script)                                                          | Satu database, satu dump                                                     |
| Biaya/kompleksitas operasional | Tinggi di shared hosting                                                              | Rendah, cocok untuk 19.900/bln                                               |
| Syarat pindah ke VPS nanti     | Mudah diisolasi                                                                       | Tetap bisa, isolasi ditingkatkan belakangan                                  |

**DIPUTUSKAN: multi-database (1 tenant = 1 database).** Alasan yang menguatkan pilihan ini: isolasi data antar-toko berada di level database (bukan sekadar disiplin query), database per tenant bisa di-backup/di-demo/di-hapus secara mandiri, dan mode ini **sudah terinstall dan terverifikasi jalan** di proyek ini (2 tenant contoh, masing-masing dengan database `tenant<uuid>` sendiri). Harga yang dibayar — dan wajib dipenuhi di Fase 0:

1. **Kuota database provider cPanel adalah syarat go/no-go.** Setiap tenant baru menghabiskan 1 database MySQL. Provider wajib mengonfirmasi kuota besar/"unlimited" secara tertulis; jumlah maksimum tenant = kuota database dikurangi database central/sistem, dan angka ini ditulis eksplisit sebelum Fase 1. Bila provider tidak mendukung, keputusan ini wajib dirombak sebelum Fase 1 (bukan di tengah jalan).
2. **Provisioning** memakai Database Manager bawaan Tenancy: saat tenant dibuat, aplikasi membuat database `tenant<uuid>` memakai user MySQL akun hosting, lalu menjalankan migration tenant (`CreateDatabase` + `MigrateDatabase`, sudah aktif di `TenancyServiceProvider`).
3. **Operasional per database:** backup terjadwal per-tenant (skrip cron dump tiap database tenant + central), restore per tenant, dan penghapusan database saat tenant dihapus permanen (`DeleteDatabase` pipeline).
4. **Refactor Fase 1 lebih besar** dibanding single-database: model toko central yang ada sekarang (`stores` milik user) harus diikat menjadi tenant, dan katalog/pesanan hidup di database tenant — bukan lagi di central. Ini disadari dan menjadi inti pekerjaan Fase 1.

### 4.3 Subdomain custom

- Format: 3–30 karakter, huruf kecil a–z, angka, dan hyphen; tidak diawali/diakhiri hyphen; unik di seluruh platform.
- **Reserved words** (tidak boleh dipakai): `www, api, mail, admin, dashboard, login, register, billing, support, help, blog, app, static, cdn, ftp, ns1, ns2, toko, store, checkout, payment, verifikasi, verify`.
- Pengecekan ketersediaan **real-time** saat user mengetik (endpoint throttled + reCAPTCHA tidak perlu di sini; cukup rate-limit).
- Ganti subdomain: **boleh** — subdomain lama mengarah ke halaman "toko pindah ke …" selama 30 hari, lalu dilepas. **DIPUTUSKAN di Fase 0.**
- Mekanisme hosting (lihat juga Bagian 8): idealnya wildcard `*.domainutama.com`; bila provider tidak mendukung, subdomain dibuat otomatis lewat **cPanel UAPI** (`SubDomain::addsubdomain`) setiap tenant baru dibuat, dan dihapus saat tenant dihapus/suspended permanen.

### 4.4 Autentikasi

- **Central:** pemilik toko login di domain utama (email/password Fortify yang sudah ada + **Google login** via Laravel Socialite; callback OAuth hanya di central domain). 2FA/passkey yang sudah ada tetap aktif.
- **Tenant:** pembeli tidak wajib login (guest checkout). Akun pembeli per toko adalah fitur fase lanjutan.
- **reCAPTCHA v3** (tak terlihat, berbasis skor) pada: register, login, lupa password, dan submit checkout publik. Verifikasi server-side ke `siteverify` dengan secret key; periksa `action` dan `hostname`. Kebijakan gagal **fail-closed di semua endpoint terproteksi** (DIPUTUSKAN di Fase 0): bila reCAPTCHA tidak dapat dihubungi, request ditolak. Daftar domain di konsol reCAPTCHA harus mencakup domain utama **dan** subdomain tenant — verifikasi dukungan pola subdomain saat setup (lihat Risiko, Bagian 10).

## 5. Ruang Lingkup Fitur Paket Standar (Rp19.900/bln)

### 5.1 Sisi pemilik toko (dashboard central)

- [ ] Register (email + Google), verifikasi email, login Google, lupa password — semua dilindungi reCAPTCHA & throttle
- [ ] Dashboard: status langganan (trial/aktif/grace/suspended), tanggal jatuh tempo, tombol perpanjang
- [ ] Buat toko: nama toko + **subdomain custom** (cek ketersediaan langsung), logo, deskripsi, nomor WhatsApp, alamat
- [ ] Kategori produk (CRUD)
- [ ] Produk: CRUD, foto produk, harga, stok, produk aktif/nonaktif, pencarian & paging
- [ ] Pesanan: daftar order masuk, detail, ubah status (Baru → Diproses → Dikirim → Selesai / Batal), bukti pembayaran dari pembeli
- [ ] Pengaturan toko: rekening pembayaran manual, ongkir (flat per pengiriman atau per kg sederhana), pesan otomatis WhatsApp ke pembeli
- [ ] Laporan sederhana: total penjualan bulan ini, jumlah order, produk terlaris, ekspor CSV
- [ ] Notifikasi: email + WhatsApp (link `wa.me`) untuk order baru

### 5.2 Sisi publik / pembeli (subdomain tenant)

- [ ] Etalase mobile-first: logo toko, pencarian, filter kategori, kartu produk (foto, nama, harga, status stok)
- [ ] Halaman detail produk (deskripsi, stok, tombol beli)
- [ ] Keranjang belanja (session per tenant)
- [ ] Checkout tamu: nama, no. WhatsApp, alamat, ongkir, metode bayar (transfer manual dengan upload bukti **atau** payment gateway bila diaktifkan pemilik)
- [ ] Stok berkurang otomatis & atomik saat order dibuat
- [ ] Konfirmasi order dengan kode order; pembeli bisa melacak status dengan no. HP + kode order
- [ ] Halaman khusus saat langganan tenant nonaktif ("Toko sedang nonaktif")

### 5.3 Sisi admin platform (kamu)

- [ ] Panel superadmin: daftar user & tenant, status langganan, suspend/aktifkan tenant, hapus tenant
- [ ] Pantau pertumbuhan: jumlah tenant trial/aktif/suspended, pendapatan bulanan
- [ ] Kode promo / perpanjangan manual (support pelanggan)
- [ ] Audit log aksi admin (siapa, kapan, tenant mana)

### 5.4 Billing langganan

- [ ] Halaman harga & pembayaran di central domain
- [ ] Webhook payment gateway terverifikasi signature + idempotent (tidak tercatat ganda saat webhook datang berulang)
- [ ] State machine langganan: `trial → active → grace → suspended`
- [ ] Pengingat jatuh tempo otomatis (email H-2, H-1, dan saat suspended) via scheduler
- [ ] Invoice sederhana (email + halaman unduh)

## 6. Di Luar Scope MVP (Backlog)

- Custom domain per toko (domain sendiri, add-on berbayar)
- Paket di atas Standar (multi-toko, kuota lebih besar, laporan lanjutan, user/staff toko)
- Varian produk kompleks (ukuran/warna dengan stok per varian) — MVP cukup stok per produk
- Ongkir otomatis per wilayah/kurir (RajaOngkir dan sejenisnya)
- Payment gateway untuk transaksi pembeli di semua toko (MVP: per toko bisa mengaktifkan bila punya akun sendiri, atau pembayaran manual)
- Akun pembeli & wishlist, diskon/kupon per toko, upsell
- Aplikasi mobile, PWA offline, multi-bahasa
- Migrasi dari platform lain (import katalog CSV) — opsional fase akhir

## 7. Rencana Pengembangan Step-by-Step

Estimasi untuk **solo developer**, termasuk testing dan security diff-review di setiap fase. Angka adalah rentang kerja fokus, bukan janji tanggal.

### Fase 0 — Keputusan & Fondasi (≈2–4 hari)

**Tujuan:** kunci keputusan yang tidak bisa diubah murah di tengah jalan.

- [ ] Pilih nama domain utama; ✅ **konfirmasi provider cPanel diterima (13 Des 2026)**: wildcard subdomain support, database MySQL **unlimited**, PHP 8.4 tersedia, terminal+Composer ada, AutoSSL/wildcard SSL didukung, resource disk 50 GB / RAM 2 GB / CPU 2 core / inode unlimited — detail di `docs/FASE-0-CHECKLIST.md` Bagian A
- [ ] Verifikasi syarat mode **multi-database yang sudah DIPUTUSKAN** (Bagian 4.2): provider cPanel wajib mendukung kuota database besar/"unlimited" (1 tenant = 1 database) — syarat go/no-go Fase 1; bila tidak mendukung, rombak keputusan sebelum Fase 1
- [ ] Pilih payment gateway & daftar akun (persyaratan KYC/NPWP); buat akun Google Cloud untuk OAuth + reCAPTCHA
- [ ] Siapkan email transaksional (SMTP Brevo/Mailgun/SendGrid tier gratis) + SPF/DKIM/DMARC
- [ ] Tulis threat model 1 halaman (`THREAT-MODEL.md`): attacker, permukaan, invarian — dipakai security diff-review
- [ ] **Selesai bila:** semua keputusan Bagian 12 terjawab; domain + cPanel target terverifikasi mendukung syarat hosting Bagian 8 (termasuk kuota database untuk mode multi-database)

### Fase 1 — Fondasi Tenancy Toko (≈1–2 minggu) — _refactor inti_

**Tujuan:** 1 toko baru = 1 tenant dengan subdomain sendiri; storefront pindah dari path ke subdomain.

- [ ] Ubah model data: toko diikat sebagai tenant **multi-database** — provisioning per tenant mengikuti pipeline Tenancy (`CreateDatabase` + `MigrateDatabase` dari `database/migrations/tenant/`), katalog & pesanan hidup di database tenant tersebut
- [ ] Provisioning otomatis saat buat toko: validasi subdomain (unik + reserved words), buat tenant/domain, siapkan data awal (kategori contoh opsional)
- [ ] Otomasi subdomain/DNS di cPanel via UAPI bila wildcard tidak tersedia; sertifikat SSL per subdomain
- [ ] Pindahkan storefront `/toko/{slug}` (central) → `{slug}.domainutama.com` (tenant); route lama central diarahkan/404 sesuai kebijakan
- [ ] Dashboard central menampilkan semua toko milik user + status subdomain tiap toko
- [ ] Migrasi/arsip data demo lama: production mulai bersih (data contoh lokal tidak ikut)
- [ ] **Selesai bila:** user baru bisa register → buat toko `namaku.domainutama.com` → halaman tokonya terbuka di subdomain; toko lain tidak bisa diakses dari subdomain itu (test isolasi lolos)

### Fase 2 — Autentikasi Publik yang Aman (≈3–5 hari)

**Tujuan:** Google login + reCAPTCHA produksi.

- [ ] Install Laravel Socialite; tombol "Lanjutkan dengan Google" di register/login (hanya central domain); akun Google yang emailnya sudah terdaftar dihubungkan dengan aman
- [ ] reCAPTCHA v3: middleware/rule validasi server-side pada register, login, lupa password, checkout; **fail-closed di semua endpoint terproteksi** bila verifikasi tidak dapat dilakukan (DIPUTUSKAN di Fase 0)
- [ ] Endpoint cek ketersediaan subdomain dengan throttle; pesan error generik (anti-enumeration email)
- [ ] Audit throttle Fortify (login/reset) tetap aktif; password policy konsisten di semua jalur
- [ ] **Selesai bila:** daftar & login pakai Google berhasil; request tanpa token reCAPTCHA valid ditolak; tidak ada email enumeration di pesan error

### Fase 3 — Katalog Produksi (≈1 minggu)

**Tujuan:** katalog siap jualan beneran.

- [ ] Upload foto produk (ganti field URL): validasi tipe konten & ukuran, kompres/ubah ukuran, simpan per tenant, hapus file lama saat produk dihapus/diupdate
- [ ] Stok masuk/keluar sederhana (field stok + penyesuaian manual), produk nonaktif tidak tampil publik
- [ ] Pencarian & filter tetap cepat (paging, indeks database)
- [ ] **Selesai bila:** pemilik bisa upload foto dari HP, foto tampil benar di etalase subdomain, dan tidak bisa menembus folder tenant lain

### Fase 4 — Keranjang, Checkout & Pesanan (≈1–2 minggu)

**Tujuan:** transaksi pertama bisa terjadi end-to-end.

- [ ] Keranjang berbasis session tenant (session ter-scope per tenant — fitur tenancy `ScopeSessions`)
- [ ] Checkout tamu: data pembeli, ongkir manual (flat / per kg), metode bayar: transfer manual + upload bukti, atau payment link gateway bila diaktifkan
- [ ] Order dibuat dalam transaksi database; stok berkurang atomik (tidak pernah negatif, tidak double-spend saat checkout bersamaan)
- [ ] Notifikasi order baru ke pemilik (email + template WhatsApp); halaman lacak order untuk pembeli (no. HP + kode order)
- [ ] Panel order pemilik: ubah status, lihat bukti transfer
- [ ] **Selesai bila:** pembeli bisa checkout dari subdomain, pemilik menerima notifikasi, stok berkurang tepat satu kali, dan order tidak bisa diakses lintas toko

### Fase 5 — Billing Langganan 19.900 (≈1 minggu)

**Tujuan:** uang masuk pertama yang terotomasi.

- [ ] Halaman harga + alur bayar langganan di central — **MVP: transfer manual + konfirmasi admin di panel (Fase 6)** sesuai keputusan Fase 0; integrasi gateway QRIS/VA/e-wallet (webhook terverifikasi) menyusul setelah provider dipilih (Fase 5 tahap 2)
- [ ] Webhook: verifikasi signature, idempotent (reference transaksi unik di database), aktifkan/perpanjang tenant hanya dari webhook terverifikasi — bukan dari redirect browser
- [ ] State machine langganan + scheduler pengingat (H-2/H-1) dan transisi trial→grace→suspended
- [ ] Tenant suspended: subdomain menampilkan halaman nonaktif; dashboard pemilik menampilkan tombol perpanjang; data utuh selama masa tenggang
- [ ] Invoice via email + halaman riwayat pembayaran
- [ ] **Selesai bila:** pembayaran simulasi di sandbox gateway mengaktifkan tenant; tenant lewat masa tenggang otomatis suspended; webhook palsu/berulang tidak menggandakan masa aktif

### Fase 6 — Admin Platform & Operasional (≈3–5 hari)

**Tujuan:** kamu bisa mengoperasikan bisnisnya.

- [ ] Panel superadmin (role khusus, bukan user biasa): tenant, langganan, suspend manual, perpanjangan manual, kode promo
- [ ] Audit log admin; proteksi route admin (auth + role + password confirmation untuk aksi destruktif)
- [ ] Backup terjadwal: script cron database (+ file tenant) ke lokasi terpisah, retensi jelas (mis. 14 hari), uji restore 1×
- [ ] Monitoring dasar: halaman `/up`, log error terpusat, alert email bila error melonjak
- [ ] **Selesai bila:** tenant bermasalah bisa di-suspend dari panel; backup terakhir bisa di-restore ke titik uji

### Fase 7 — Hardening, Beta & Launch (≈1 minggu)

**Tujuan:** siap menerima pengguna berbayar pertama.

- [ ] Security diff-review untuk seluruh perubahan sejak Fase 1 + perbaikan temuan; rotasi secret produksi; `APP_DEBUG=false` terverifikasi
- [ ] Uji beban ringan etalase & checkout (shared hosting perlu bukti tidak cepat kena limit CPU)
- [ ] SEO dasar per tenant (title/meta per toko & produk), halaman Syarat/Kebijakan Privasi, halaman status nonaktif yang sopan
- [ ] Beta tertutup 10–20 UMKM: trial 7 hari, kumpulkan feedback alur checkout & pembayaran
- [ ] **Selesai bila:** beta lancar tanpa insiden data, kriteria Bagian 12 terpenuhi → rilis publik

### Fase 8 — Pasca-Launch (backlog bertahap)

Custom domain per toko → varian produk → ongkir otomatis → laporan lanjutan → paket di atas Standar → staff/kasir per toko → pindah VPS bila pertumbuhan menuntut (arsitektur dibuat portable sejak awal).

**Total estimasi MVP (Fase 0–7): ±6–9 minggu kerja fokus solo developer.**

## 8. Checklist Teknis cPanel (Shared Hosting)

Risiko terbesar proyek ini bukan kode, melainkan batasan shared hosting. Verifikasi semua sebelum Fase 1 selesai:

- [ ] **PHP 8.4 tersedia** (syarat Tenancy v4) dengan ekstensi: `pdo_mysql, mbstring, openssl, tokenizer, xml, ctype, bcmath, fileinfo, gd` (atau imagick)
- [ ] **Wildcard subdomain** `*.domainutama.com` didukung — bila tidak, siapkan otomasi **cPanel UAPI** (`SubDomain::addsubdomain`, `SSL::…`) memakai API token akun cPanel; subdomain dibuat/dihapus mengikuti lifecycle tenant
- [ ] **SSL:** wildcard SSL bila tersedia; jika tidak, AutoSSL per subdomain (pastikan subdomain terdaftar sebagai domain di cPanel agar AutoSSL memprosesnya)
- [ ] **Proses background tidak persisten:** scheduler via cron `* * * * * php artisan schedule:run`; queue via cron per menit `php artisan queue:work --once` (bukan Horizon/Supervisor — tidak bisa di shared). Pekerjaan berat harus dirancang tahan pola ini
- [ ] **Tidak ada Redis** (umumnya): cache, session, queue = **database** (sudah dipakai proyek ini)
- [ ] **Limit akun:** jumlah database MySQL, inode, disk, CPU/EP — tentukan batas tenant dari sini (kuota foto per toko, paging wajib)
- [ ] **Deploy:** Git Version Control cPanel atau terminal: `composer install --no-dev --optimize-autoloader`; arahkan document root ke folder `public/`; `storage/` & `bootstrap/cache/` writable
- [ ] **Email:** jangan pakai SMTP cPanel untuk notifikasi transaksional massal (reputasi & limit); pakai penyedia SMTP transaksional + SPF/DKIM/DMARC
- [ ] **Backup:** cron dump database terjadwal ke penyimpanan eksternal; uji restore
- [ ] **Portabilitas:** hindari ketergantungan khusus cPanel di luar provisioning subdomain, agar pindah VPS nanti tinggal rehospesifik subdomain wildcard sungguhan

## 9. Integrasi Layanan Eksternal

| Layanan                                  | Fungsi                                      | Catatan                                                                                                |
| ---------------------------------------- | ------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| Google OAuth (Socialite)                 | Login pemilik toko                          | Callback hanya di central domain; batasi scope ke `openid email profile`                               |
| reCAPTCHA v3                             | Lindungi register/login/forgot/checkout     | Daftar semua hostname tenant; verifikasi `action` + `hostname` di server; fail-closed di endpoint auth |
| Payment gateway (Midtrans/Xendit/Duitku) | Langganan 19.900 + opsi bayar pembeli       | Webhook wajib signature + idempotency; prioritaskan QRIS untuk biaya                                   |
| SMTP transaksional (Brevo dll)           | Verifikasi, reset, pengingat, notif order   | SPF/DKIM/DMARC sebelum launch                                                                          |
| WhatsApp                                 | Notifikasi order (link `wa.me` manual dulu) | API resmi (WABA) adalah fase lanjutan; MVP cukup deep-link                                             |

## 10. Keamanan, Privasi & Kepatuhan (Ringkas)

- Setiap fitur wajib lolos **security diff-review** (aturan proyek `AGENTS.md`) sebelum dinyatakan selesai; test isolasi tenant adalah test wajib, bukan opsional.
- Kebijakan kata sandi konsisten di semua jalur (terdaftar, reset, ganti); throttle login/reset; pesan error generik.
- Data pribadi (UU PDP): Kebijakan Privasi, tujuan pemrosesan jelas, jangan simpan data lebih dari perlu (bukti transfer & data order punya retensi), sediakan penghapusan akun.
- Upload foto: validasi konten, nama file server-side, disk privat per tenant.
- Secret hanya di `.env` production (tidak pernah di repo); rotasi `APP_KEY` hanya dengan rencana (memutus sesi & data terenkripsi lama).

## 11. Risiko & Mitigasi

| Risiko                                                                       | Dampak                                     | Mitigasi                                                                                                                                                                                                     |
| ---------------------------------------------------------------------------- | ------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Provider cPanel tidak mendukung wildcard subdomain                           | Subdomain custom tidak bisa otomatis penuh | Fase 0 verifikasi; fallback otomasi UAPI per tenant                                                                                                                                                          |
| Kuota database cPanel habis (konsekuensi multi-database yang DIPUTUSKAN)     | Tenant baru gagal dibuat                   | Syarat go/no-go Fase 0: provider wajib mendukung kuota database besar/"unlimited" secara tertulis; jumlah tenant dibatasi kuota DB secara eksplisit; bila tidak mendukung, keputusan dirombak sebelum Fase 1 |
| PHP cPanel < 8.4                                                             | Tenancy v4 tidak terinstall di production  | Verifikasi Fase 0; bila hanya 8.3, turunkan ke Tenancy v3 atau ganti host                                                                                                                                    |
| Queue tidak berjalan persisten di shared                                     | Email/notifikasi tertunda                  | Desain job pendek + cron per menit; jangan andalkan pekerjaan real-time                                                                                                                                      |
| reCAPTCHA menolak subdomain tenant (hostname)                                | Skor selalu gagal di tenant                | Uji saat setup; daftar hostname; fallback v2 checkbox di checkout bila perlu                                                                                                                                 |
| Biaya payment gateway memakan margin 19.900                                  | Rugi per transaksi (VA flat fee)           | Utamakan QRIS; tampilkan VA sebagai opsi; hitung ulang MDR dengan tarif resmi                                                                                                                                |
| Email masuk spam                                                             | Verifikasi & pengingat tidak sampai        | SMTP transaksional + SPF/DKIM/DMARC, uji ke Gmail/Outlook                                                                                                                                                    |
| Kebocoran isolasi antar-tenant (query nyasar ke koneksi central/tenant lain) | Data toko lain terbaca/tertulis            | Database terpisah per tenant (keputusan multi-database) + test isolasi otomatis; audit semua jalur yang memakai koneksi eksplisit                                                                            |
| Penyalahgunaan trial (subdomain spam)                                        | Hosting penuh & reputasi buruk             | reCAPTCHA + throttle + batas trial per akun/perangkat pembayaran; review manual tenant mencurigakan                                                                                                          |
| Biaya tooling cPanel/Fase                                                    | Overrun                                    | Beta kecil dulu; hosting diupgrade dari pendapatan                                                                                                                                                           |

## 12. Keputusan yang Harus Dipilih (sebelum Fase 1)

| #   | Keputusan                                      | Rekomendasi brief                                                                                                                                              | Alternatif                                                                     |
| --- | ---------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| 1   | Mode tenancy: single vs multi-database         | ✅ **Multi-database (1 tenant = 1 database) — DIPUTUSKAN**                                                                                                     | Single-database (hanya bila provider terbukti tidak mendukung kuota DB)        |
| 2   | 1 akun pemilik = berapa toko di paket Standar? | ✅ **1 toko per akun — DIPUTUSKAN**                                                                                                                            | s.d. 3 toko (upgrade nanti)                                                    |
| 3   | Masa trial & grace                             | ✅ Trial **7 hari**, grace **3 hari**, data disimpan 30 hari setelah suspended — **DIPUTUSKAN**                                                                | Trial 14 hari (rekomendasi awal brief)                                         |
| 4   | Payment gateway utama                          | ✅ **Manual transfer dulu (MVP) — DIPUTUSKAN**; gateway QRIS menyusul setelah provider dipilih                                                                 | Langsung gateway QRIS (Midtrans/Xendit/Duitku)                                 |
| 5   | Ganti subdomain                                | ✅ **Boleh ganti, subdomain lama redirect 30 hari lalu dilepas — DIPUTUSKAN**                                                                                  | Tanpa redirect / tidak boleh ganti                                             |
| 6   | reCAPTCHA mode gagal (Google down)             | ✅ **Fail-closed di semua endpoint terproteksi (register/login/checkout) — DIPUTUSKAN**                                                                        | Fail-open (checkout saja / global)                                             |
| 7   | Domain utama                                   | ✅ **Berekstensi .id — DIPUTUSKAN**; nama spesifik menyusul dibantu pada Fase 0 (`docs/FASE-0-CHECKLIST.md` Bagian B), kriteria: pendek, mudah diucapkan/dieja | .com                                                                           |
| 8   | Pembayaran pembeli di tenant                   | Manual transfer + bukti upload (MVP), gateway per toko fase berikut                                                                                            | Gateway platform memotong komisi (model lain, perlu keputusan bisnis terpisah) |

## 13. Kriteria Launch MVP

- [ ] User bisa register (email/Google, terverifikasi, reCAPTCHA) dan membuat toko dengan subdomain custom yang langsung terbuka beserta SSL valid
- [ ] Pemilik bisa mengelola katalog (dengan foto) dan menerima order dari subdomain tokonya
- [ ] Pembeli bisa checkout tamu dan pemilik menerima notifikasi; stok akurat
- [ ] Langganan Rp19.900 terbayar via QRIS (webhook terverifikasi) dan perpanjangan/suspended/grace berjalan otomatis
- [ ] Test isolasi antar-tenant lolos; tidak ada route tenant yang bisa dibuka dari domain central dan sebaliknya
- [ ] Backup production teruji restore; panel admin bisa suspend tenant bermasalah
- [ ] Beta 10–20 toko tanpa insiden kehilangan data

## 14. Ringkasan Timeline

| Fase          | Isi                                                    | Estimasi        |
| ------------- | ------------------------------------------------------ | --------------- |
| 0             | Keputusan + verifikasi cPanel & layanan eksternal      | 2–4 hari        |
| 1             | Fondasi tenancy toko (Store = Tenant, subdomain + SSL) | 1–2 minggu      |
| 2             | Google login + reCAPTCHA                               | 3–5 hari        |
| 3             | Katalog produksi (upload foto)                         | 1 minggu        |
| 4             | Keranjang, checkout, order                             | 1–2 minggu      |
| 5             | Billing langganan 19.900                               | 1 minggu        |
| 6             | Admin platform & operasional (backup)                  | 3–5 hari        |
| 7             | Hardening & beta launch                                | 1 minggu        |
| **Total MVP** |                                                        | **±6–9 minggu** |
