# CatatDuit

Aplikasi keuangan pribadi di atas starter Express + Expo + PostgreSQL, mengikuti PRD CatatDuit dan prototypenya. Semua angka uang dalam Rupiah (IDR), antarmuka bahasa Indonesia.

## Layar (Expo Router, `apps/mobile/src/app/(tabs)/`)

| Tab | File | Isi |
| --- | --- | --- |
| Catat | `index.tsx` | Rekap bulanan (bulan bisa digeser, peringatan boncos), form catat transaksi tiga ketukan (jenis, nominal + chip cepat, kategori, catatan, tanggal), kartu batas harian, transaksi terbaru (hari ini & kemarin), detail/edit/hapus transaksi lewat bottom sheet. |
| Riwayat | `riwayat.tsx` | Pencarian catatan/kategori, filter jenis & kategori, rentang tanggal, ringkasan total hasil filter, daftar per tanggal dengan muat lebih banyak, detail/edit/hapus. |
| Analisis | `analisis.tsx` | Perbandingan pemasukan vs pengeluaran, sisa & status (Aman/Waspada/Boncos), rata-rata per hari, hari terboros, donut per kategori interaktif, tren harian interaktif. Bulan bisa digeser; ketuk label bulan untuk kembali ke bulan ini. |
| Pengaturan | `pengaturan.tsx` | Edit nama profil, batas harian & bulanan (dialog atur), switch pengingat batas, ekspor CSV sesuai rentang tanggal (file dibagikan lewat share sheet), info aplikasi, keluar. |

Komponen bersama ada di `apps/mobile/src/features/finance/components/`; logika murni (format Rupiah, tanggal, status boncos, batas, CSV) di `features/finance/format.ts` dan diuji di `src/test/finance-format.test.ts`.

## API (`apps/api`, semua butuh sesi + origin tepercaya)

| Method & path | Kegunaan |
| --- | --- |
| `GET /api/categories` | Kategori bawaan (seed migrasi) + kategori milik akun. |
| `GET /api/transactions` | Daftar transaksi dengan `limit`, `offset`, `search`, `type`, `categoryId`, `from`, `to`. `meta.summary` berisi `count`, `income`, `expense` untuk seluruh baris yang cocok filter. |
| `POST /api/transactions` | Buat transaksi. Idempotent lewat `clientId` per akun: kirim ulang mengembalikan baris yang sama (200) alih-alih menggandakan. |
| `GET/PATCH/DELETE /api/transactions/:id` | Detail, ubah (`categoryId`, `amount`, `note`, `transactionDate`), hapus. Semua dibatasi kepemilikan. |
| `GET /api/summary?month=YYYY-MM` | Rekap bulan: `income`, `expense`, total per kategori (urut terbesar), dan `daily` (satu entri per hari). |
| `GET /api/budgets`, `PUT /api/budgets` | Batas harian & bulanan; akun baru otomatis punya default Rp150.000 / Rp5.500.000. |
| `GET/PATCH /api/preferences` | Preferensi akun (`reminderEnabled`). |

Validasi input ada di `packages/shared/src/validators/finance.ts`, tipe DTO di `packages/shared/src/types/api.ts`. Uji integrasi: `apps/api/src/test/finance.test.ts`.

## Database (Drizzle, `apps/api/src/db/schema/`)

- `categories`: kategori bawaan (`user_id` NULL, di-seed oleh migrasi `0001_*`) atau milik akun; `type` expense/income, `icon`, `color`, `sort_order`.
- `transactions`: `user_id`, `category_id`, `type`, `amount numeric(14,2)`, `note`, `transaction_date`, `client_id` (unik per akun), index `(user_id, transaction_date desc)`, `(user_id, category_id)`.
- `budgets`: satu baris aktif per `(user_id, period)`.
- `user_preferences`: satu baris per akun (`reminder_enabled`).

## Catatan implementasi & batasan MVP

- Sinkronisasi langsung ke server lewat TanStack Query (refetch saat aplikasi kembali ke depan); antrian offline lokal belum diimplementasikan.
- Edit profil baru mengganti nama; email hanya tampilan (perlu alur verifikasi email Better Auth).
- Kategori bawaan belum bisa ditambah/diubah dari UI; API sudah membatasi kategori berdasarkan kepemilikan.
- Ekspor CSV ditulis ke cache aplikasi (`expo-file-system`) lalu dibagikan lewat `expo-sharing` (fallback `Share.share`).
- Contoh Notes di API (`/api/notes`, `/api/admin/notes`) dan layar admin tetap ada sebagai contoh RBAC; UI CatatDuit tidak menautkannya.

## TestID penting untuk Maestro

`type-expense` / `type-income`, `amount`, `quick-<nominal>`, `category-<nama>`, `note`, `date`, `date-today` / `date-yesterday`, `save-transaction`, `tx-edit` / `tx-delete` / `delete-confirm`, `tab-catat` / `tab-riwayat` / `tab-analisis` / `tab-pengaturan`, `search-input`, `prev-month`, `next-month`, `month-label`, `legend-<kategori>`, `bar-day-<n>`, `open-profile`, `open-limits`, `open-export`, `reminder-switch`, `sign-out`. Alur utama: `apps/mobile/.maestro/catat.yaml`.
