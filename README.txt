MAXIM TRACKER — DATA KE GOOGLE SHEET

A. SETUP GOOGLE SHEET (sekali saja, bisa dari HP)
1. Buka script.google.com di browser HP, aktifkan "Desktop site"
   (Chrome: titik tiga > Desktop site | Safari: aA > Request Desktop Website).
2. New project, hapus isi default, tempel seluruh isi Code.gs.
3. Ganti GANTI_KODE_RAHASIA dengan kode buatanmu, lalu Save.
4. Deploy > New deployment > ikon roda gigi > Web app.
   - Execute as: Me
   - Who has access: Anyone
   Klik Deploy, izinkan akses (Advanced > Go to project), lalu salin Web app URL (berakhiran /exec).
5. Google Sheet "Maxim Tracker Data" otomatis muncul di Google Drive saat pertama kali app mengirim data.
   Kalau Code.gs diubah: Deploy > Manage deployments > Edit > New version.

B. PUBLISH APLIKASI (GitHub Pages)
1. Upload index.html, manifest.json, sw.js ke repository (timpa file lama).
2. Buka URL GitHub Pages, tab Statistik > "Sinkron Google Sheet",
   tempel URL Web App + kode rahasia, tekan "Simpan & tes koneksi".
3. iPhone Safari: Share > Add to Home Screen. Ulangi langkah B2 di tiap perangkat.

CATATAN:
- Data order disimpan di sheet "Data" di Google Sheet kamu, bukan di browser.
- Perlu internet untuk simpan/lihat data. Kalau gagal, order tidak hilang: form tetap terisi, tinggal coba lagi.
- URL & kode rahasia disimpan di perangkat (bukan di GitHub), jadi aman dari repo publik.
- Order lama di browser (kalau ada) ditawarkan untuk dikirim ke Sheet saat pertama tersambung.
- Ekspor Excel dan backup JSON tetap ada.
