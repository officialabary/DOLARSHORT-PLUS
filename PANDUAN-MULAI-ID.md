# DOLARSHORT-PLUS — Panduan mulai

## Penting
Paket ini adalah **starter project**, belum aplikasi produksi siap dibuka untuk publik. Fitur short link dasar tersedia, tetapi autentikasi lengkap, dashboard pengguna, admin aman, anti-spam/anti-fraud, dan pengujian keamanan masih perlu dikerjakan.

## Menghubungkan Supabase
1. Buka Supabase Dashboard untuk project kamu.
2. Salin **Project URL / API URL** dari Integrations → Data API.
3. Salin **Publishable key** dari Project Settings → API Keys. Untuk proyek lama, `anon` key juga dapat digunakan.
4. Isi nilai tersebut pada `NEXT_PUBLIC_SUPABASE_URL` dan `NEXT_PUBLIC_SUPABASE_ANON_KEY` di file `.env.local`.
5. Untuk fitur redirect, isi `SUPABASE_SERVICE_ROLE_KEY` di `.env.local` dengan secret key server dari Supabase. Key ini sangat rahasia: jangan kirim ke siapa pun, jangan masukkan ke browser, dan jangan beri awalan `NEXT_PUBLIC_`.
6. Jalankan isi `supabase/schema.sql` melalui Supabase → SQL Editor.

## Menjalankan di komputer
Persyaratan: Node.js 20+ dan npm.

1. Ekstrak ZIP ini.
2. Buka terminal pada folder `DOLARSHORT-PLUS`.
3. Salin `.env.example` menjadi `.env.local`.
4. Isi variabel lingkungan sesuai langkah Supabase di atas.
5. Jalankan `npm install`.
6. Jalankan `npm run dev`.
7. Buka `http://localhost:3000`.

## Deploy
Deploy Next.js dapat dilakukan ke layanan hosting yang mendukung Next.js. Masukkan ke pengaturan Environment Variables hosting variabel yang sama seperti di `.env.local`, lalu deploy. Ganti `NEXT_PUBLIC_SITE_URL` dengan URL website hasil deploy.

## Keamanan sebelum dipublikasikan
Jangan membuka layanan untuk umum sebelum menambahkan rate limiting, CAPTCHA, pemeriksaan URL/domain, perlindungan phishing/malware, autentikasi dan otorisasi yang benar, kebijakan privasi/penyalahgunaan, serta pengujian keamanan. Jangan mengandalkan halaman `/admin` yang tersembunyi sebagai proteksi admin.
