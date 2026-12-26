# Threat model: SaaS Toko Online (saas-toko-online)

<!-- threat-model-format: 1 -->

> **Status: DRAFT (dibuat agen pada Fase 0, 13 Des 2026). Belum dibaca/dikoreksi owner.**
> Entry dengan tanda `(assumed)` adalah asumsi yang harus dikonfirmasi/diubah owner sebelum file ini dianggap berlaku penuh. Reviewer tetap membacanya sebagai panduan kuat, seperti draft pada umumnya.
> Keputusan produk yang menjadi dasar file ini: 1 toko = 1 tenant = 1 subdomain = 1 database MySQL (multi-database); 1 akun pemilik = 1 toko pada paket Standar; trial 7 hari, grace 3 hari; pembayaran MVP manual transfer (gateway menyusul); domain utama .id (nama menyusul).

## System

SaaS toko online multi-tenant untuk UMKM Indonesia. Aplikasi central (domain utama) menangani registrasi pemilik, dashboard, dan billing langganan Rp19.900/bulan. Setiap toko adalah satu tenant Tenancy for Laravel v4 dengan subdomain custom (`{slug}.domainutama.id`) dan **database MySQL sendiri**; katalog, pesanan, dan sesi pembeli hidup di database tenant. Terpasang di cPanel shared hosting (production target); pengembangan lokal di Laravel Herd. Tests, seeders demo, dan tooling perkakas tidak ikut ke production.

## Principals

- P1 Pengunjung anonim internet: siapa pun yang bisa membuka domain central atau subdomain tenant mana pun. Controls: Host header & URL yang diminta, isi form publik, upload bukti transfer, data checkout. Trusted for: nothing.
- P2 Pembeli tamu (guest checkout): pelanggan toko tertentu. Controls: nama, nomor WhatsApp, alamat, pilihan produk & jumlah, file bukti transfer di tenant tempatnya berbelanja. Trusted for: membuat order di tenant itu saja.
- P3 Pemilik toko (user terautentikasi di central): Controls: nama toko, subdomain pilihan, data katalog dan harga, status order tokonya. Trusted for: mengelola tokonya sendiri saja (1 toko pada paket Standar).
- P4 Operator platform (kamu/admin SaaS): Controls: konfigurasi server, konfirmasi pembayaran manual, suspend/aktifkan tenant, secret di `.env`. Trusted for: operasi platform — aksi destruktif tetap butuh konfirmasi & tercatat di audit log.
- P5 Pihak ketiga terverifikasi: Google (klaim identitas OAuth) dan payment gateway (webhook Fase 5+). Controls: assertion/webhook yang ditandatangani provider. Trusted for: hanya klaim yang signature-nya terverifikasi server-side. `(assumed — gateway belum dipilih)`

## Assets

- A1 Data tenant lain: katalog, pesanan, dan data pembeli milik toko lain.
- A2 Kredensial & sesi pemilik toko dan admin platform (termasuk sesi Fortify & token 2FA/passkey).
- A3 Integritas status langganan: masa aktif tidak boleh bertambah tanpa pembayaran terverifikasi.
- A4 Database central: akun, tabel `tenants`/`domains`, dan pemetaan subdomain → tenant.
- A5 Kuota hosting bersama: database MySQL, disk, dan CPU akun cPanel dipakai semua tenant.

## Wanted

- W1 Kebocoran/penulisan lintas tenant: data satu toko terbaca/terubah dari subdomain atau akun toko lain. Where: S1, S2, S3. Why: isolasi tenant adalah produk itu sendiri.
- W2 Pengambilalihan atau penabrakan subdomain: mendaftarkan subdomain milik toko lain, reserved word, atau varian yang membingungkan (case/encoding). Where: S2. Why: subdomain adalah identitas toko di mata pembeli.
- W3 Aktivasi langganan tanpa pembayaran sah: webhook palsu/berulang, konfirmasi manual yang bisa dimanipulasi, atau masa aktif yang bisa diperpanjang dari sisi client. Where: S5. Why: ini mesin uangnya.
- W4 Penyalahgunaan upload (foto produk, bukti transfer): eksekusi kode, path traversal, atau pengurasan kuota disk tenant lain. Where: S3, S6. Why: shared hosting — satu tenant abuser mengganggu semua.
- W5 Bypass autentikasi & enumerasi akun: login/register/reset/Google-account-linking yang membocorkan keberadaan email atau melewati verifikasi. Where: S4. Why: akun pemilik = kunci tokonya.
- W6 Sesi tenant yang bocor lintas subdomain: cookie/status login tenant A terbawa ke tenant B (atau sebaliknya ke central). Where: S2, S3. Why: sesi membawa konteks tenant.

## Not wanted

- N1 Serangan yang butuh akses admin platform (P4) sendiri. Reason: principal terpercaya untuk operasi; risiko utamanya insider, di luar jangkauan review kode.
- N2 Berkurangnya hardening header pada halaman demo lokal. Reason: tidak ship ke production; production wajib konfigurasi terpisah.
- N3 Informasi tenant id pada route demo tenant (`routes/tenant.php` menampilkan id tenant di domainnya sendiri). Reason: diterima eksplisit untuk demo Fase 1; route demo diganti route tenant sungguhan sebelum launch. Nama database sudah dihapus dari response.

## Validation

- V1 Setiap finding isolasi menyebut principal penyerang, input yang dikontrol, dan jalur file:baris dari input ke operasi lintas tenant — bukan sekadar "seharusnya ada scope".
- V2 Isolasi dibuktikan dengan dua tenant dummy lokal: data yang dibuat di tenant A tidak terbaca dari tenant B maupun central, dan domain tak dikenal menghasilkan 404. Contoh harness yang ada: `php artisan test --filter=TenancyTest` (identifikasi/routing) plus verifikasi manual dua tenant MariaDB di Herd saat pengembangan.
- V3 Temuan billing harus menunjukkan jalur aktivasi tanpa pembayaran terverifikasi (webhook palsu, replay, atau manipulasi sisi client), bukan sekadar "webhook sebaiknya diverifikasi".
- V4 Review tidak mengeksekusi kode: klaim didasarkan pada sumber di head; langkah yang berada di dalam dependency/package dilaporkan dengan confidence lebih rendah dan dinamai.

## Surfaces

### S1 Central web (auth, dashboard, kelola toko, billing)

- paths: `routes/web.php`, `routes/settings.php`, `app/Http/Controllers/**`, `app/Policies/**`, `app/Http/Requests/**`
- reached by: P1 (register/login publik), P3 (dashboard), P4 (admin)
- input: kredensial, data toko/produk dari form, pilihan subdomain, nominal & referensi pembayaran
- invariants:
    - I1 Route central hanya menjawab di central domain (`config/tenancy.php` `identification.central_domains`, satu domain). Enforced: `routes/web.php` `Route::domain(...)` loop.
    - I2 Setiap aksi atas toko memeriksa kepemilikan server-side. Enforced: `app/Policies/StorePolicy.php`, form request `authorize()`.
    - I3 Hanya data hasil `validated()` yang masuk model; field kepemilikan/status tidak pernah dari input client. Enforced: `app/Http/Requests/Save*Request.php`.
- sinks: query database central, pembuatan tenant & database baru, perubahan status langganan.

### S2 Identifikasi tenant & provisioning

- paths: `app/Providers/TenancyServiceProvider.php`, `app/Models/Tenant.php`, `routes/tenant.php`, `bootstrap/app.php`
- reached by: P1 (Host header semua subdomain), P3 (buat toko), P4 (console/tinker)
- input: Host header request; slug subdomain pilihan pemilik; tidak ada tenant id dari body/parameter pada route teridentifikasi domain.
- invariants:
    - I1 Domain tak dikenal gagal tertutup sebagai 404, bukan 500 dan bukan central. Enforced: `bootstrap/app.php` render `TenantCouldNotBeIdentifiedException` → `abort(404)`; middleware `PreventAccessFromUnwantedDomains`.
    - I2 Tenant dipilih hanya dari baris `domains` di database central berdasarkan Host — tidak pernah dari input aplikasi lain. Enforced: `InitializeTenancyByDomain`.
    - I3 Pembuatan tenant membuat tepat satu database `tenant<uuid>` dan migrasi tenant; penghapusan tenant menghapus databasenya. Enforced: pipeline `CreateDatabase`/`MigrateDatabase`/`DeleteDatabase` di `TenancyServiceProvider::events()`.
    - I4 Subdomain unik global dan tidak memakai reserved word. Enforced: validasi saat provisioning `(assumed — Fase 1)`.
- sinks: DDL database (CREATE/DROP DATABASE), routing antar-database.

### S3 Storefront & checkout tenant

- paths: `routes/tenant.php`, `app/Http/Controllers/** (tenant)`
- reached by: P1, P2
- input: keranjang/session, data checkout, file bukti transfer, parameter pencarian/filter.
- invariants:
    - I1 Semua query tenant berjalan di koneksi tenant hasil identifikasi domain; tidak ada fallback diam-diam ke central. `(assumed — Fase 4)`
    - I2 Harga & total dihitung ulang server-side dari katalog tenant; stok berkurang atomik dan tidak negatif. `(assumed — Fase 4)`
    - I3 Sesi ter-scope per tenant (`ScopeSessions`). Enforced: middleware stack `routes/tenant.php`.
- sinks: query database tenant, penurunan stok, pembuatan order, penyimpanan file upload.

### S4 Autentikasi (Fortify + Google)

- paths: `config/fortify.php`, `app/Providers/FortifyServiceProvider.php`, `app/Actions/Fortify/**`, `routes/settings.php`
- reached by: P1, P3, P4
- input: kredensial, token reset/verifikasi, assertion Google (Fase 2).
- invariants:
    - I1 Login/reset dibatasi throttle; pesan error generik (tidak membocorkan keberadaan email). Enforced: limiter Fortify.
    - I2 Password ter-hash framework, atribut sensitif tidak terserialisasi ke response/Inertia props. Enforced: cast `hashed` & `#[Hidden]` di `app/Models/User.php`.
    - I3 Aksi sensitif (ganti email/password, hapus akun, nonaktifkan 2FA) butuh konfirmasi password.
- sinks: sesi login, token reset, penguncian/perubahan kredensial.

### S5 Billing & pembayaran langganan

- paths: `app/Http/Controllers/** (billing)`, `routes/web.php`
- reached by: P3 (bayar), P4 (konfirmasi manual MVP), P5 (webhook gateway Fase 5+)
- input: bukti transfer manual (MVP), notifikasi/webhook gateway, pilihan paket.
- invariants:
    - I1 Langganan hanya aktif/bertambah dari pembayaran terverifikasi: konfirmasi admin atas bukti (MVP) atau signature webhook (gateway). Tidak pernah dari redirect browser. `(assumed — Fase 5)`
    - I2 Referensi transaksi unik; replay webhook tidak menggandakan masa aktif. `(assumed — Fase 5)`
    - I3 Tenant suspended tidak melayani storefront, datanya tidak berubah selama masa tenggang. `(assumed — Fase 5)`
- sinks: perubahan `subscription_*` tenant, perpanjangan masa aktif.

### S6 Upload & penyimpanan file

- paths: `app/Http/Controllers/** (upload)`, `config/filesystems.php`, `storage/**`
- reached by: P2 (bukti transfer), P3 (foto produk, logo)
- input: file dari browser (nama, tipe konten, ukuran).
- invariants:
    - I1 Tipe divalidasi dari isi file (`mimes`/deteksi konten), ukuran dibatasi, nama file dibuat server-side. `(assumed — Fase 3/4)`
    - I2 File tersimpan di area tenant sendiri dan tidak dapat dieksekusi web server.
- sinks: filesystem, disk hosting bersama (kuota A5).

## Global invariants

- G1 Route central tidak pernah menjawab di subdomain tenant, dan route tenant tidak pernah menjawab di central domain. Enforced: `routes/web.php` (domain loop) + `PreventAccessFromUnwantedDomains`.
- G2 Tidak ada kredensial di repository: secret hanya dari `.env` production. Enforced: review diff + `.gitignore`.
- G3 Setiap fitur baru lolos security diff-review sebelum selesai (aturan `AGENTS.md`), termasuk test isolasi untuk permukaan tenant.
