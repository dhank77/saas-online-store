---
version: 1
slug: "resources-js-pages-storefront-show-tsx"
primary_target: "resources/js/pages/storefront/show.tsx"
related_targets: ["resources/js/components/storefront-layout.tsx"]
---

# Surface Brief: Tenant Storefront (`resources/js/pages/storefront/show.tsx`)

- **Scope:** Tenant storefront landing page (`resources/js/pages/storefront/show.tsx`) & shared storefront shell (`resources/js/components/storefront-layout.tsx`)
- **Mode:** Persuade
- **Audience:** Pembeli online yang mengunjungi subdomain toko UMKM (kuliner, fashion, kerajinan, dll.) dari link WhatsApp, Instagram, atau TikTok.
- **Job:** Membuat pembeli langsung melihat katalog produk, menyaring kategori atau mencari barang dengan cepat, lalu masuk ke halaman produk untuk menambah ke keranjang/checkout.
- **Constraints:** Netral dan fleksibel untuk segala jenis UMKM sehingga foto produk menjadi bintang utama; tetap mempertahankan fungsi pencarian, filter kategori, pagination, lacak pesanan, keranjang (`cartCount`), dan dukungan Light/Dark mode.

## Direction contract

- **THESIS:** Katalog Lembar & Bingkai Foto — permukaan alabaster hangat yang netral dengan grid produk bergaris tipis arsitektural sehingga foto produk setiap UMKM menjadi pusat warna dan perhatian.
- **OWN-WORLD:** Latar alabaster hangat (`#F8F7F4` / dark `#111110`), lembar katalog putih bersih (`#FFFFFF` / dark `#191917`), tinta karbon pekat (`#141413` / dark `#F5F4F0`), garis tipis struktural tanpa kartu bersarang, `Bricolage Grotesque` untuk judul toko & produk, serta `JetBrains Mono` `tabular-nums` untuk domain, stok, dan harga Rupiah.
- **STORY:** Pembeli membuka link toko, langsung mengenali nama toko & navigasi keranjang/lacak pesanan di header, menyaring kategori atau mencari produk di baris atas, lalu memilih produk dari grid foto yang rapi untuk masuk ke detail dan checkout.
- **FIRST VIEWPORT:** Header ringkas dengan monogram inisial toko, domain, tombol Light/Dark, Lacak Pesanan, dan pil Keranjang hitam karbon; diikuti judul `Katalog {store.name}` + input pencarian di kanan, baris pil kategori dengan jumlah produk, dan grid katalog 4 kolom bergaris tipis langsung di atas lipatan.
- **FORM:** Katalog Lembar & Bingkai Foto (list position 7 of 7, assigned), seed:b32f339e585dcc93.
- **FINISH:** "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"
