# Fase 0 — Checklist Eksekusi

> Pendamping `docs/BRIEF-SAAS-TOKO-ONLINE.md` Bagian 7 (Fase 0). Dokumen ini adalah daftar kerja konkret Fase 0 dengan statusnya.
> Terakhir diperbarui: 13 Desember 2026

## Keputusan yang sudah terkunci

| #   | Keputusan                     | Hasil                                                                                                       |
| --- | ----------------------------- | ----------------------------------------------------------------------------------------------------------- |
| 1   | Pemetaan toko ↔ tenant        | **1 toko = 1 tenant = 1 subdomain = 1 database MySQL = 1 langganan**                                        |
| 2   | Mode tenancy                  | **Multi-database** (1 tenant = 1 database `tenant<uuid>`)                                                   |
| 3   | Toko per akun (paket Standar) | **1 toko per akun pemilik**                                                                                 |
| 4   | Trial & grace                 | **Trial 7 hari, grace 3 hari**; data disimpan 30 hari setelah suspended                                     |
| 5   | Payment gateway               | **Belum dipilih — MVP manual transfer + konfirmasi admin**; gateway QRIS otomatis menyusul (Fase 5 tahap 2) |
| 6   | Domain utama                  | **.id — nama belum dipilih**, dibantu pada langkah D di bawah                                               |
| 7   | Ganti subdomain               | ✅ **Boleh ganti, redirect 30 hari lalu dilepas — DIPUTUSKAN**                                              |
| 8   | reCAPTCHA gagal (Google down) | ✅ **Fail-closed di semua endpoint terproteksi — DIPUTUSKAN**                                               |

Konsekuensi keputusan #5 terhadap brief: alur aktivasi langganan MVP adalah transfer manual → admin mengonfirmasi di panel (Fase 6) → masa aktif ditambah. Webhook gateway, signature verification, dan idempotency tetap dibangun saat gateway dipilih, bukan di MVP manual.

## A. Verifikasi cPanel (syarat go/no-go multi-database) — ✅ TERKONFIRMASI 13 Des 2026

Jawaban provider (diteruskan owner): wildcard subdomain **support** · batas database MySQL **unlimited** · **PHP 8.4 tersedia** · terminal + Composer **ada** · AutoSSL per-subdomain dan wildcard SSL **didukung** · resource: disk **50 GB**, inode **unlimited**, RAM **2 GB**, CPU **2 core**.

Artinya syarat go/no-go **multi-database TERPENUHI** (database unlimited untuk 1 tenant = 1 database) dan jalur wildcard subdomain bisa dipakai — provisioning subdomain per tenant tidak perlu jalur UAPI satu per satu (tetap diverifikasi empiris saat domain live di Fase 1: buat satu subdomain uji dan pastikan aplikasi tenancy menjawabnya). Bila salah satu jawaban ternyata berbeda di praktik, keputusan multi-database (Bagian 4.2 brief) wajib dirombak dulu.

### A1. Template pesan ke provider (copy-paste)

> Halo, saya berencana menjalankan aplikasi Laravel multi-tenant SaaS. Mohon konfirmasi tertulis untuk hal berikut:
>
> 1. Apakah tersedia **wildcard subdomain** `*.domainanda.com` (semua subdomain diarahkan ke satu aplikasi), atau subdomain harus dibuat satu per satu?
> 2. Berapa **batas jumlah database MySQL** dalam paket saya? Aplikasi membuat 1 database per tenant (dibuat otomatis dari aplikasi via user MySQL akun).
> 3. Versi PHP tertinggi yang tersedia (butuh **PHP 8.4**)? Ekstensi apa saja yang aktif (pdo_mysql, mbstring, bcmath, fileinfo, gd/imagick)?
> 4. Apakah tersedia **terminal + Composer** di cPanel?
> 5. Apakah **AutoSSL** mendukung subdomain satu per satu, dan apakah tersedia sertifikat **wildcard SSL**?
> 6. Bagaimana limit resource akun ini (CPU/EP, memori, inode, disk)?
>    Terima kasih.

### A2. Cara verifikasi mandiri di cPanel UI (bila enggan menunggu balasan)

- [x] **PHP 8.4**: provider menyatakan tersedia. Sisa verifikasi empiris di server: menu _MultiPHP Manager_ → pilih 8.4 untuk domain; cek _Select PHP Version → Extensions_: `pdo_mysql, mbstring, openssl, tokenizer, xml, ctype, bcmath, fileinfo, gd`.
- [x] **Kuota database**: provider menyatakan **unlimited** → syarat multi-database terpenuhi.
- [x] **Wildcard subdomain**: provider menyatakan **support**. Sisa verifikasi empiris saat domain live (Fase 1): buat satu subdomain uji, pastikan aplikasi tenancy yang menjawab.
- [ ] **Cron**: belum ditanyakan eksplisit ke provider — verifikasi mandiri di menu _Cron Jobs_ (tersedia standar di cPanel; wajib untuk scheduler & queue `queue:work --once`).
- [x] **Terminal/Composer**: provider menyatakan **ada**.
- [x] **SSL**: AutoSSL per-subdomain dan **wildcard SSL didukung** menurut provider.
- [x] **Resource akun**: disk 50 GB, inode unlimited, RAM 2 GB, CPU 2 core (catatan: kuota foto per tenant di Fase 3 harus dihitung terhadap disk 50 GB ini).

## B. Domain utama (.id) — pemilihan nama

Kriteria nama: pendek (≤ 12 huruf idealnya), mudah diucapkan & dieja lewat telepon, tidak mengandung angka/hyphen sebisa mungkin, tidak menyerupai merek lain, cek ketersediaan + hindari nama yang sudah jadi merek dagang besar.

- [ ] Susun 5–10 kandidat nama (format: `<brand>.id`)
- [ ] Cek ketersediaan di registrar resmi .id (PANDI-accredited) — `.id` tidak dijual di semua registrar internasional
- [ ] Registrasi domain + aktifkan perpanjangan otomatis
- [ ] Daftarkan domain ke: Google OAuth (authorized domains), reCAPTCHA (domain list), provider SMTP (SPF/DKIM/DMARC), payment gateway (saat dipilih)

## C. Layanan eksternal — setup akun

Urutkan pembuatan akun mengikuti ketergantungan: domain → DNS/email → OAuth/reCAPTCHA.

- [ ] **SMTP transaksional** (Brevo/Mailgun/SendGrid tier gratis): buat akun, verifikasi domain (SPF/DKIM/DMARC), simpan kredensial di `.env` production (jangan di repo)
- [ ] **Google Cloud OAuth client** (Web application): redirect URI = `https://domainutama.id/auth/google/callback` _(path final mengikuti implementasi Socialite di Fase 2)_; scope minimal `openid email profile`
- [ ] **reCAPTCHA v3**: buat site key + secret key; daftarkan domain utama dan pola subdomain tenant; catat hasil uji hostname di subdomain tenant (lihat Risiko brief)
- [ ] **Payment gateway**: _ditunda_ sesuai keputusan #5 — cukup siapkan berkas KYC (KTP/NPWP, data usaha) sebagai persiapan; aktivasi MVP manual

## D. Dokumen yang sudah dibuat pada Fase 0 (sisi kode)

- [x] `THREAT-MODEL.md` (root repo, format skill cloudflare-security-audit) — **status DRAFT**: owner wajib membaca & mengkoreksi entry `(assumed)` sebelum file ini dianggap berlaku penuh
- [x] Brief direvisi sesuai keputusan (#1 s.d. #6 di atas): `docs/BRIEF-SAAS-TOKO-ONLINE.md`

## Kriteria selesai Fase 0

- [x] Semua jawaban verifikasi cPanel (Bagian A) terkonfirmasi provider (13 Des 2026) — **kuota database unlimited** dan **PHP 8.4 tersedia**; sisa verifikasi empiris ringan di server (menu MultiPHP, wildcard subdomain uji, cron) saat domain live
- [ ] Domain utama .id terdaftar & DNS mengarah ke cPanel
- [ ] SMTP transaksional terverifikasi (email uji terkirim, lolos SPF/DKIM)
- [ ] Google OAuth client & reCAPTCHA keys dibuat dan dicatat di `.env` contoh internal (bukan repo)
- [x] Keputusan #7 & #8 di tabel atas dikonfirmasi owner (13 Des 2026): ganti subdomain dengan redirect 30 hari; reCAPTCHA fail-closed
- [ ] Owner sudah membaca `THREAT-MODEL.md` dan mengoreksi asumsi

**Status sekarang:** Bagian A (cPanel) selesai & terkonfirmasi provider; D selesai; **semua keputusan tabel di atas terkunci**. Sisa pekerjaan Fase 0 (jalur kritis pendaftaran domain): B (daftar domain .id), lalu C (setup SMTP/Google/reCAPTCHA — butuh domain jadi), dan review owner atas `THREAT-MODEL.md`.
