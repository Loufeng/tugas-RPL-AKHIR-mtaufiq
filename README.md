# Sistem Pakar Rekomendasi Menu Makanan Sehat — SPPG Tapos Depok

Aplikasi web **Next.js (App Router) + TypeScript + Tailwind CSS + Supabase (PostgreSQL)** dengan animasi halus **GSAP + ScrollTrigger + Framer Motion + Lenis Smooth Scroll**.

## Fitur Utama (Sesuai UC-01 s/d UC-09)
- **UC-01 Login & Role-Based Access**: Ahli Gizi, Chef, dan Ketua SPPG (mendukung Supabase Auth & Mode Demo instan).
- **UC-02 & UC-03 Input Kalori & Alergi**: Preset kalori cepat (`1500`–`2200`), deteksi kategori otomatis, dan multi-pilih alergi.
- **UC-04 Rekomendasi Forward Chaining**: Mesin inferensi dengan jejak penalaran (*reasoning trace*) transparan + cetak PDF.
- **UC-05 Informasi Nilai Gizi**: Tabel menu tervalidasi dan daftar bahan makanan per 100g.
- **UC-06, UC-07, UC-08 Modul Chef**: Kelola bahan, kelola menu, dan susun komposisi dengan kalkulator gizi otomatis.
- **UC-09 Validasi Ketua SPPG**: Antrean persetujuan menu (*Setujui* / *Tolak dengan catatan*).

## Cara Menjalankan di Antigravity / Lokal
1. Ekstrak zip ini dan buka foldernya di **Antigravity** (atau VS Code).
2. Jalankan instalasi paket:
   ```bash
   npm install
   ```
3. *(Opsional untuk mode database live)* Buat proyek gratis di **Supabase**, jalankan isi `supabase/schema.sql` di **SQL Editor**, lalu salin `.env.example` menjadi `.env.local` dan isi URL + Anon Key Supabase Anda.
   *(Jika `.env.local` belum diisi, aplikasi otomatis berjalan dalam **Mode Demo Lokal** menggunakan data seed SPPG Tapos Depok agar langsung bisa dicoba!)*
4. Jalankan server lokal:
   ```bash
   npm run dev
   ```
5. Buka `http://localhost:3000` di browser.

## Cara Hosting Online (Gratis di Vercel)
1. Push folder proyek ini ke repository **GitHub** kelompok.
2. Buka [vercel.com](https://vercel.com), klik **Add New Project**, pilih repository GitHub tersebut.
3. Masukkan `NEXT_PUBLIC_SUPABASE_URL` dan `NEXT_PUBLIC_SUPABASE_ANON_KEY` di **Environment Variables**.
4. Klik **Deploy** — aplikasi langsung online dengan URL `.vercel.app`!
