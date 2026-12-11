# DOLARSHORT PLUS — paket awal website

Ini adalah **starter project**, bukan sistem produksi yang sudah selesai. Halaman depan dan API pembuatan slug sudah disiapkan; login, dashboard penuh, admin yang aman, monetisasi, anti-fraud, dan payout masih perlu tahap integrasi dan pengujian.

## Kebutuhan
- Komputer/laptop disarankan untuk menjalankan dan deploy.
- Node.js 20 atau lebih baru.
- Akun GitHub dan Supabase.
- Jangan pernah membagikan password, OTP, `SUPABASE_SERVICE_ROLE_KEY`, atau kredensial rahasia.

## Jalankan secara lokal
1. Ekstrak ZIP.
2. Buka folder proyek di terminal.
3. Jalankan `npm install`.
4. Salin `.env.example` menjadi `.env.local`.
5. Isi `NEXT_PUBLIC_SUPABASE_URL` dan `NEXT_PUBLIC_SUPABASE_ANON_KEY` dari Supabase Dashboard > Project Settings > API.
6. Isi `SUPABASE_SERVICE_ROLE_KEY` di `.env.local` dari Supabase Dashboard > Project Settings > API Keys. **Rahasiakan key ini; hanya dipakai server.**
7. Jalankan isi `supabase/schema.sql` di Supabase Dashboard > SQL Editor.
8. Jalankan `npm run dev`, lalu buka `http://localhost:3000`.

Contoh `.env.local`:
```
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=ey...
SUPABASE_SERVICE_ROLE_KEY=ey... (RAHASIA, server saja)
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

## Fitur yang ada pada paket ini
- Landing page responsif.
- Form URL shortener dasar yang menyimpan slug ke Supabase.
- Route redirect berdasarkan slug.
- Kerangka halaman login, registrasi, dan admin.
- SQL awal untuk profil, tautan, dan event klik.

## Belum siap untuk publik / produksi
Sebelum membuka pendaftaran umum, wajib lengkapi:
- Supabase Auth dan verifikasi email.
- Kepemilikan tautan dan dashboard pengguna.
- Proteksi admin berbasis role yang diverifikasi di server; jangan mengandalkan menyembunyikan URL `/admin`.
- Rate limiting, CAPTCHA, deteksi spam/phishing/malware, blocklist domain, dan laporan penyalahgunaan.
- Privasi, syarat layanan, kebijakan konten, penghapusan akun, dan mekanisme banding.
- Validasi redirect dan logging yang meminimalkan data pribadi.
- Anti-fraud dan aturan trafik yang transparan.
- Payout hanya dari pendapatan yang sah dan terverifikasi.
- Uji keamanan, backup, monitoring, serta batas penggunaan dan biaya hosting.

## Monetisasi
Google AdMob ditujukan untuk aplikasi mobile. Untuk website, evaluasi Google AdSense atau jaringan iklan web lain sesuai persetujuan dan kebijakannya. Jangan memberi imbalan kepada pengguna untuk klik atau melihat iklan Google; jangan membuat klik iklan buatan. Penghasilan tidak dijamin.

## Deploy
Deploy dapat dilakukan setelah proyek dan konfigurasi lingkungan siap. Untuk penggunaan komersial, pilih paket hosting yang mengizinkan penggunaan komersial dan sesuai proyeksi trafik. Domain khusus dapat ditambahkan setelah website lolos pengujian.

## Struktur
- `app/` halaman dan API Next.js
- `app/api/shorten/` endpoint pembuatan short link
- `app/[slug]/` endpoint redirect
- `supabase/schema.sql` skema database awal
- `.env.example` contoh konfigurasi tanpa rahasia
