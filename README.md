# Database Kinerja Bapas Ciangir

1. Spreadsheet: Bagikan > Akses umum > "Siapa saja yang memiliki link" sebagai Pelihat.
2. Buat repository di GitHub, unggah semua file (folder `api` harus tetap ada).
3. Vercel: Add New > Project > pilih repository > Framework "Other" > Deploy.
4. Agar link foto, video, dan laporan bisa diklik:
   - console.cloud.google.com: buat project, aktifkan "Google Sheets API", buat API key,
     lalu batasi key itu hanya untuk Google Sheets API.
   - Vercel: Settings > Environment Variables > `GOOGLE_API_KEY`, lalu Redeploy.

Jangan tulis API key di dalam kode. Jangan ubah urutan kolom spreadsheet.
