# Database Kinerja Bapas Ciangir

## 1. Apps Script
1. Di spreadsheet: Ekstensi > Apps Script. Hapus isinya, tempel isi `Code.gs`.
2. Ganti `TOKEN` dengan kata rahasia yang panjang, lalu Simpan.
3. Deploy > New deployment > jenis "Web app".
   Execute as: **Me**. Who has access: **Anyone**. Klik Deploy dan izinkan akses.
4. Salin URL yang berakhiran `/exec`.

## 2. GitHub dan Vercel
1. Unggah `index.html`, `package.json`, dan folder `api` ke GitHub.
   Jangan unggah `Code.gs` yang sudah berisi token.
2. Di Vercel: Add New > Project > pilih repository.
3. Environment Variables: `APPS_SCRIPT_URL` (URL /exec) dan `TOKEN` (sama persis), lalu Deploy.
   Jika sudah pernah deploy, lakukan Redeploy.

## Catatan
- Kalau `Code.gs` diubah: Deploy > Manage deployments > Edit > Version "New version".
- Jangan ubah urutan kolom spreadsheet.
