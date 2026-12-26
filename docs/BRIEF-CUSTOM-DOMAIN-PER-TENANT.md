# Brief: Custom Domain per Tenant (per toko)

> Status: DRAFT — perlu keputusan sebelum implementasi. Terakhir diperbarui: 26 Desember 2026
> Terkait: `docs/BRIEF-SAAS-TOKO-ONLINE.md` (Bagian 4.3, 6), `docs/FASE-0-CHECKLIST.md`

---

## 1. Konteks & Tujuan

Saat ini, 1 toko = 1 tenant = 1 domain berbentuk subdomain:

- Domain tenant dibuat dari slug toko + domain pusat: `{slug}.{centralDomain}`
  (mis. `toko-demo.saas-online-store.test`).
- Identifikasi tenancy dilakukan **per domain** (middleware `InitializeTenancyByDomain`
  di `routes/tenant.php`), sehingga domain hostname adalah kunci tenant.
- Domain tenant disimpan di tabel `domains` (stancl `Domain`): kolom `domain` (unik)
    - `tenant_id`.

Target: toko (tenant) boleh **"memakai" domain kustom miliknya** (domain client,
mis. `toko.kedai.jabardigital.id`) sebagai domain utama tenant, menggantikan arah
subdomain. Short-term subdomain lama tetap redirect selama 30 hari
(keputusan "ganti subdomain boleh", lihat `docs/BRIEF-SAAS-TOKO-ONLINE.md` Bagian 4.3).

## 2. Fakta kode yang memengaruhi desain

| Aspek                       | Temuan                                                                                                                                                                     |
| --------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Domain tenant saat ini      | `StoreProvisioner::provision()` memanggil `$tenant->createDomain($store->domain)`, dan `Store::domain` dihitung dari `slug . '.' . centralDomain` (`app/Models/Store.php`) |
| Validasi subdomain saat ini | `SubdomainAvailabilityController`: regex `^[a-z0-9]+(?:-[a-z0-9]+)*$`, panjang 3–30, membuang reserved words dari `StoreProvisioner::RESERVED_SLUGS`                       |
| Ganti subdomain             | `StoreProvisioner::changeDomain()` menambah domain baru (`{slug}.centralDomain`) dan menghapus row domain usang (>30 hari)                                                 |
| Central domain              | `config('tenancy.identification.central_domains')` (dari `APP_URL`); central routes di `routes/web.php` diikat dengan `Route::domain(...)` per domain ini                  |
| Middleware tenant routes    | `routes/tenant.php`: `web`, `InitializeTenancyByDomain`, `PreventAccessFromUnwantedDomains`, `ScopeSessions`, `EnsureTenantSubscriptionIsActive`                           |
| Tabel domain                | `domains.domain` UNIQUE, `domains.tenant_id` → `tenants.id`                                                                                                                |

Implikasi penting: untuk domain kustom bekerja, **wajib ada row di tabel `domains`
dengan hostname domain kustom itu** — tanpa row, tenancy tidak diidentifikasi dan
storefront di domain kustom akan 404/gagal. Domain kustom **tidak boleh** ditambah ke
`tenancy.identification.central_domains` (central domain harus satu; lihat
`PreventAccessFromUnwantedDomains`).

## 3. Aturan domain kustom (yang harus didefinisikan sebelum kode)

Rekomendasi aturan validasi domain kustom:

1. **Format host**: FQDN, huruf kecil, tanpa skema/port/path. Contoh regex:
   `^[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)+$`
   (setiap label tidak diawali/diakhiri hyphen; TLD minimal 2 huruf).
2. **Reserved words**: label pertama tidak boleh masuk `StoreProvisioner::RESERVED_SLUGS`
   (kecuali jika domain kustom berada di bawah domain utama dan hanya label
   subdomain yang diblokir).
3. **Unik**: `DB::table('domains')->where('domain', $domain)->exists()` harus false
   (sama seperti pengecekan subdomain saat ini).
4. **Kedaluwarsa**: pola yang sama dengan ganti subdomain — domain lama tetap
   redirect ke domain aktif selama 30 hari, lalu row dihapus (sesuai keputusan #5).

## 4. Keputusan yang perlu dipilih

| #   | Keputusan                                                                     | Rekomendasi                                                                                                                                     |
| --- | ----------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| D1  | Apakah custom domain menggantikan subdomain (default subdomain tetap dibuat)? | Custom domain menjadi **domain utama** tenant; subdomain default tetap dibuat sebagai redirect selama 30 hari                                   |
| D2  | Sumber keputusan "domain aktif" untuk `Store->domain`                         | Gunakan row `domains` tenant yang "aktif" (belum expired / bukan redirect). `Store::domain` harus diubah agar tidak selalu `slug.centralDomain` |
| D3  | Apakah ada endpoint pengecekan ketersediaan domain kustom?                    | Ya — endpoint serupa `/subdomain-availability` (mis. query `domain=...`) dengan throttle; cek unik di tabel `domains`                           |
| D4  | Dari mana domain kustom diinput?                                              | Form buat/edit toko (mis. field opsional `custom_domain`)                                                                                       |

## 5. Alur implementasi (terkait kode)

1. **Input & validasi**: extend `SaveStoreRequest` + `SubdomainAvailabilityController`
   (pindah ke "domain availability" umum) untuk memvalidasi domain kustom
   (format, reserved, unik di tabel `domains`).
2. **Provision**: `StoreProvisioner::provision()` tetap membuat tenant + database
   (pipeline `CreateDatabase` + `MigrateDatabase`), tetapi domain yang dibuat
   (`createDomain`) adalah domain kustom (jika dipilih), bukan `slug.centralDomain`.
3. **Perubahan `Store::domain`**: saat ini accessor mengembalikan `slug.'.'.centralDomain`.
   Ubah agar mengembalikan domain aktif tenant (dari tabel `domains`), sehingga semua
   tampilan (dashboard toko, redirect subdomain, dll) konsisten.
4. **Ganti/ubah domain**: `StoreProvisioner::changeDomain()` sudah menambah row
   domain baru dan membersihkan row usang >30 hari — cocok untuk custom domain juga;
   pastikan logika redirect domain lama (30 hari) tetap jalan.
5. **DNS & SSL** (lihat Bagian 6).

## 6. DNS, SSL, dan infrastruktur

- Pemilik toko (atau Anda) membuat DNS untuk domain kustom:
    - Jika domain kustom berada **di bawah domain utama** (mis. `toko.kedai.domainutama.com`),
      wildcard `*.domainutama` sudah menangani subdomain; domain root/apex masih butuh
      record sendiri.
    - Jika domain kustom berada di domain lain, buat A record (atau CNAME/ALIAS)
      mengarah ke IP server.
- SSL untuk domain kustom harus valid (mis. AutoSSL di cPanel, atau sertifikat dari
  penyedia). Catatan: sertifikat wildcard untuk `*.domainutama` tidak otomatis
  menutupi domain di domain lain.
- Karena tenancy diidentifikasi per host, domain kustom harus resolve ke server
  sebelum tenant storefront di domain kustom bisa dibuka.

## 7. Dampak fitur lain

- **reCAPTCHA**: hostname domain kustom harus didaftarkan (jika fitur reCAPTCHA
  dipakai di halaman tenant).
- **Media produk**: URL asset tenant dibangun dari host request; pastikan tetap
  benar di domain kustom (cek `Storage::disk('public')->url()` + `tenancy.filesystem`).
- **Central domain**: tetap satu; akses route central dari host domain kustom
  harus ditolak (perilaku `PreventAccessFromUnwantedDomains`) — itu diinginkan.

## 8. Verifikasi

- [ ] Buat toko dengan custom domain → row `domains` berisi domain kustom milik tenant
- [ ] Akses `http://domainkustom/` → storefront tenant terbuka (data tenant terisolasi)
- [ ] Subdomain default lama → redirect ke domain kustom (30 hari), lalu dilepas
- [ ] Domain kustom duplikat ditolak; format/reserved invalid ditolak
- [ ] Central domain tetap melayani route central; host domain kustom tidak bisa akses route central
- [ ] Test isolasi tenant tetap lolos (`tests/Feature/TenancyTest.php`)

## 9. Risiko utama

| Risiko                                          | Dampak                            | Mitigasi                                         |
| ----------------------------------------------- | --------------------------------- | ------------------------------------------------ |
| Domain kustom tidak resolvable                  | Tenant tidak diidentifikasi → 404 | Verifikasi DNS + row `domains` sebelum serahkan  |
| Row `domains` salah/hostname beda dengan DNS    | Storefront 404 meski DNS benar    | Sinkronisasi: ubah domain → update row `domains` |
| Custom domain tumpang tindih domain tenant lain | Ambiguitas identifikasi           | Cek unik di tabel `domains` (unik constraint)    |

## 10. Catatan implementasi (29 Desember 2026)

Keputusan yang dipilih saat implementasi:

- **D1 resolved**: custom domain menjadi domain aktif tenant; subdomain (slug.centralDomain) tetap dibuat sebagai baris domain kekal selama jendela redirect 30 hari.
- **D2 resolved**: custom domain disimpan sebagai field `custom_domain` di tabel `stores`; `Store::domain` mengembalikan `custom_domain` bila diisi, else `slug.centralDomain`.
- **D3 resolved**: endpoint `/subdomain-availability?domain=...` dipakai untuk pengecekan format + keunikan domain kustom.
- **D4 resolved**: input "Domain kustom (opsional)" di form buat/edit toko (`resources/js/components/toko-forms.tsx`).
- Perubahan kode: migrasi `2026_12_26_000000_add_custom_domain_to_stores_table.php`, `Store` (fillable + accessor `domain`), `SaveStoreRequest` (validasi format + normalisasi lowercase), `StoreProvisioner` (`setDomain`, `pruneStaleDomains`, subdomain row tetap dibuat), `StoreController` (cek keunikan custom_domain + sinkron domain), `SubdomainAvailabilityController` (cek domain), serta test di `tests/Feature/StoreManagementTest.php`.
