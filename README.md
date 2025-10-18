# Meta AI Video Generator (EMU-Video via Replicate)

Aplikasi web sederhana untuk generate video dari prompt teks menggunakan model Meta EMU-Video melalui API Replicate.

## Menjalankan secara lokal

1. Siapkan Node.js 18+.
2. Install dependencies:
   
   ```bash
   npm install
   ```

3. Buat file `.env` dari contoh:
   
   ```bash
   cp .env.example .env
   # lalu isi REPLICATE_API_TOKEN=... dengan token Replicate Anda
   ```

4. Jalankan server:
   
   ```bash
   npm start
   ```

   Akses di `http://localhost:3000`.

## Cara pakai

- Isi prompt (deskripsi video), lalu klik Generate.
- Aplikasi akan membuat prediction di Replicate dan melakukan polling status hingga selesai.
- Saat selesai, video akan ditampilkan dan tersedia link Download.

## Konfigurasi tambahan

- Port server dapat diatur via `PORT` pada `.env`.
- Untuk produksi, lindungi API server Anda dan batasi origin jika perlu.

## Catatan

- API dan model pada Replicate dapat berubah. Sesuaikan endpoint atau input jika ada perubahan di dokumentasi resmi.