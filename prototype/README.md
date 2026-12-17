# Prototipe CatatDuit

Folder ini menyimpan artefak desain yang menjadi acuan aplikasi CatatDuit di repo ini.

- `PRD.md` — PRD CatatDuit (masalah, kebutuhan fungsional F1–F8, user flow, arsitektur, skema database, tech stack).
- `design/catat.page.jsx` — prototipe halaman **Halaman Utama (Catat)**.
- `design/riwayat.page.jsx` — prototipe halaman **Riwayat**.
- `design/analisis.page.jsx` — prototipe halaman **Analisis**.
- `design/pengaturan.page.jsx` — prototipe halaman **Pengaturan**.
- `design/tokens-extra*.json` — token desain tambahan (warna kategori, panel hero, skala teks, spacing) yang dipakai di prototipe.

Prototipe ditulis sebagai modul React JSX untuk kanvas Desain BikinPakeAI (token desain, tanpa library eksternal selain ikon Iconify), sedangkan aplikasi aslinya di `apps/mobile` memakai Expo Router + NativeWind + TanStack Query dan API nyata di `apps/api`. Lihat [docs/catatduit.md](../docs/catatduit.md) untuk pemetaan fitur prototipe ke implementasi aplikasi.
