# Testing Lokal via Herd — Subdomain Tenant

> Cara membuka storefront tenant (`{slug}.saas-toko-online.test`) di browser lokal.
> Berlaku untuk pengembangan lokal (Herd). Di production (cPanel), wildcard subdomain
> `*.domainutama` yang menangani ini di level DNS server — langkah di dokumen ini tidak diperlukan.

## Kenapa perlu langkah khusus?

Herd di Windows me-resolve situs dari **hosts file** (satu entri per situs, tanpa wildcard).
Subdomain tenant seperti `toko-demo.saas-toko-online.test` karenanya tidak ter-resolve
sampai ditambahkan ke hosts file, walaupun routing Herd/valet dan aplikasinya sendiri
sudah mendukung subdomain tersebut.

## Cara pakai

1. **Sinkronkan subdomain tenant ke hosts file** (terminal PowerShell **Run as administrator**):

    ```powershell
    cd C:\Users\itham\Laravel\saas-toko-online
    php artisan tenancy:sync-hosts
    ```

    Command ini membaca semua domain dari tabel `domains` dan menulis blok bertanda
    khusus ke `C:\Windows\System32\drivers\etc\hosts`:

    ```
    # BEGIN tokosaas tenant hosts (php artisan tenancy:sync-hosts)
    127.0.0.1 toko-demo.saas-toko-online.test
    # END tokosaas tenant hosts
    ```

    Jalankan ulang setiap kali tenant/subdomain baru dibuat atau diganti — blok akan
    diganti (bukan diduplikasi). Command menolak berjalan di environment `production`.
    Opsi: `--dry-run` untuk melihat isi blok tanpa menulis.

2. **Buka di browser:**
    - Central: <http://saas-toko-online.test>
    - Tenant demo: <http://toko-demo.saas-toko-online.test>
    - Tenant baru akan beralamat `http://{subdomain}.saas-toko-online.test`

3. **Login pemilik** (central): `test@example.com` / `password`, atau registrasi akun baru lalu buat toko — subdomain tokonya langsung bisa dibuka setelah langkah 1 diulang.

## Alternatif tanpa mengubah hosts file

Trik IP-host bawaan Herd/valet — buka URL berikut di browser:

```
http://127.0.0.1/toko-demo.saas-toko-online.test/
```

Host lengkap ditulis setelah IP; Herd mengekstraknya sebagai HTTP_HOST sehingga
identifikasi tenant tetap bekerja. Cocok untuk cek cepat tanpa elevasi admin.

## Catatan

- Preview widget di dalam Herd Studio tidak bisa membaca frame lintas-origin
  (subdomain tenant ≠ origin central), jadi verifikasi visual tenant dilakukan di
  browser biasa; respons aplikasinya dapat dicek via `curl http://{slug}.saas-toko-online.test/`.
- Di production (cPanel) semua ini tidak diperlukan: wildcard subdomain + wildcard SSL
  sudah terkonfirmasi didukung provider (lihat `docs/FASE-0-CHECKLIST.md`).
