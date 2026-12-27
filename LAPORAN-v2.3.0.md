# Snap Sempoi v2.3.0 — Laporan (3 Disember 2026)

Live: https://empty-da840.web.app  ·  KerjaSempoi: https://kerjasempoi.web.app/apps/snap-sempoi

## Yang ditambah
| # | Ciri | Butiran |
|---|------|---------|
| 1 | **iPhone Duo / telefon lipat** | Skrin luar (~466 px) dan skrin dalam (~626 px) disusun dengan betul. Bila anda lipat atau buka telefon, kolaj kekal dan kanvas disusun semula. Dalam posisi separuh lipat, app membaca *Viewport Segments API* Safari: posisi **laptop** meletakkan kolaj di skrin atas dan alat di skrin bawah, manakala posisi **buku** meletakkan kolaj di kiri dan alat di kanan. Tiada apa-apa yang diletakkan di atas engsel. |
| 2 | **Pelekat lebih banyak** | 6 kategori (84 pelekat) kini 18 kategori (441 pelekat): Hari Raya, Tahun Baru Cina, Deepavali, Merdeka, Hari Jadi, Kahwin, Haiwan, Alam, Cuaca, Sukan, Sekolah & Kerja, Niaga dan lain-lain. |
| 3 | **Templat ucapan sedia** (tab Teks) | 12 templat: Hari Raya, Tahun Baru Cina, Deepavali, Merdeka, Hari Jadi, Kahwin, Konvo, Terima Kasih, Jualan, Baru, Sebelum/Selepas dan Keluarga. Setiap satu siap dengan fon, warna dan pelekat. |
| 4 | **Seret untuk tukar gambar** | Tekan lama gambar (½ saat, telefon bergetar), kemudian seret ke sel lain. |
| 5 | **PC: seret & lepas, tampal** | Lepaskan gambar ke dalam app untuk mula kolaj, atau lepaskan satu gambar atas sel untuk menggantinya. Ctrl+V menampal gambar. |
| 6 | **HEIC** | Cuba buka dengan cara kedua. Jika masih gagal, mesej jelas menerangkan cara menukar format kamera iPhone. |
| 7 | **Simpan PNG / JPG** + butang **Story / Status 9:16** | Pilihan format diingati. |
| 8 | **Latar bercorak** | 15 corak: titik, jalur, grid, petak, kertas, hati dan bintang, dalam warna logo. |
| 9 | **Fon terbina dalam app** | 10 fon (477 KB) disertakan dalam app, jadi teks tetap cantik tanpa internet dan tidak bergantung pada Google Fonts. |
| 10 | Tab bawah dalam landskap | 2 baris × 4 supaya label tidak bertindih. Skrin lebar (≥560 px) menyusun senarai dalam beberapa baris. |

## Keputusan ujian
| Ujian | Keputusan |
|-------|-----------|
| 375×812 gelap & cerah | Lulus |
| iPhone Duo skrin luar 466×678 dan skrin dalam 626×890 | Lulus |
| Separuh lipat: laptop (atas/bawah) dan buku (kiri/kanan), simulasi segmen | Lulus: kanvas di satu segmen, alat di segmen lain |
| Landskap 890×626 | Lulus |
| Templat Hari Raya, latar corak, tekan lama → seret tukar | Lulus |
| Simpan PNG (453 KB, image/png), butang 9:16 | Lulus |
| Tampal (Ctrl+V) ganti sel, seret & lepas ganti sel, fail HEIC rosak → mesej HEIC | Lulus |
| Live: v2.3.0, SW aktif, 29 fail di-cache (termasuk 19 fon), cache 2.2.0 dibuang, tiada ralat konsol | Lulus |
| KerjaSempoi: logo + 3 tangkapan skrin live = 200, saiz sama dengan fail build | Lulus |

## Belum diuji / had
- **iPhone Duo sebenar belum diuji.** Posisi separuh lipat diuji dengan simulasi segmen (`window.__snapFold`). Dalam Safari 27, *Viewport Segments API* masih di belakang *feature flag*. Jika Apple tidak menghidupkannya, app tetap berfungsi pada skrin luar dan dalam (susun atur biasa), tetapi tidak membahagikan skrin di engsel.
- Pada `localhost`, pelayar ujian dalam app menolak pendaftaran service worker. Di laman live, SW didaftarkan dan aktif seperti biasa.
- iPhone/Android sebenar: Kongsi ke Foto, getaran semasa tekan lama, HEIC.

## Perlu anda buat sendiri (Firestore, saya tidak dibenarkan ubah)
1. **KerjaSempoi Admin** → https://kerjasempoi.web.app/admin → Apps → SNAP SEMPOI:
   - Version: `2.3.0` (live masih memaparkan 2.1.1)
   - Accent colour: `#FCC00E`
   - Features (EN & BM) dan Release notes 2.3.0: salin daripada `E:\SISTEM ONLINE\DATABASE KERJASEMPOI\src\data\seed.js` (entri `slug: 'snap-sempoi'`)
   - Tutup banner "The website is being updated", jika sudah tidak diperlukan.
2. Kemas kini seterusnya: naikkan `version` dalam package.json, kemudian klik `DEPLOY.bat`.

## Backup
- Snap Sempoi: `backup\snap-sempoi-2.3.0\` (+ `backup\SENARAI-VERSI.txt`)
- KerjaSempoi: `backups\kerjasempoi-source-20261203-134053.zip`. `scripts\backup-local.mjs` dibetulkan supaya `npm run backup` juga berfungsi dari Git Bash.
