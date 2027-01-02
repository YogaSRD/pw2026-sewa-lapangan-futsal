# Sewa Lapangan Futsal

Aplikasi ini dibuat untuk digunakan oleh admin dan pelanggan sewa lapangan futsal. Aplikasi ini diharapkan memudahkan pelanggan memesan lapangan dan membantu admin mengelola penyewaan lapangan.

- Tim: Egyd Computer
- Live: https://pw2026-sewa-lapangan-futsal.vercel.app
- Mentor: menyusul

## Anggota & pembagian fitur

| Nama | NPM | Peran | Fitur yang dipegang |
|------|-----|-------|----------------------|
| Mochammad ibnu Elang Dirgantara | 243040005 | Ketua | Login, role, dan database |
| Allkhanidr Cavisya Gedalzi | 243040001 | Anggota | Katalog lapangan |
| Aldi Adriansyah | 243040019 | Anggota | Kelola lapangan oleh admin |
| M Ali Fauzi JR | 243040079 | Anggota | Booking lapangan |
| Yoga | 243040025 | Anggota | Pembayaran dan deploy |

## Akun demo

Menyusul.

## ERD

Menyusul.

## Tech stack & API publik

Aplikasi ini memakai Next.js 16, Tailwind CSS, Prisma, Supabase, dan Better Auth. API publik yang dipakai adalah Midtrans sandbox untuk pembayaran.

## Cara menjalankan di lokal

1. Clone repository ini
2. Jalankan `npm install`
3. Salin `.env.example` menjadi `.env`, lalu isi nilainya
4. Jalankan `npm run dev`
5. Buka http://localhost:3000

## AI Log

| Tanggal | Anggota | Tool | Untuk apa | File / fitur |
|---------|---------|------|-----------|--------------|
| 2026-12-29 | Yoga | Claude | Menyusun dan merapikan README | README.md |
| 2026-12-29 | Yoga | Claude | .env.example dan pengaturan Next.js | .env.example, next.config.mjs |
| 2027-01-01 | Yoga | Claude | Hitungan total dan DP | lib/hitung-bayar.js |

## Fitur eksplorasi yang diklaim

Payment gateway dengan Midtrans sandbox. Lokasi kode menyusul.