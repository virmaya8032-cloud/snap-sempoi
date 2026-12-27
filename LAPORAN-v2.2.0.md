# Snap Sempoi v2.2.0 — Laporan naik taraf (3 Disember 2026)

Live: https://empty-da840.web.app  ·  KerjaSempoi: https://kerjasempoi.web.app/apps/snap-sempoi

## Pepijat yang dibetulkan
| # | Masalah | Pembetulan |
|---|---------|-----------|
| 1 | Kebocoran memori: gambar dan cache penapis/kabur tidak pernah dibuang (gambar diganti, dipadam, pemilih dibatalkan, tukar kolaj, eksport 4K). Ini boleh menyebabkan Safari iPhone memuat semula halaman. | Cache yang tidak digunakan lagi dibuang secara automatik, dan cache eksport besar dibuang selepas simpan |
| 2 | Mod Bebas: slider Bayang = 0 tetapi bayang masih ada (`shadow \|\| 10`) | Bayang mengikut slider (lalai 10 bila masuk mod Bebas) |
| 3 | Eksport gagal secara senyap jika peranti tidak mampu membina gambar 4K | Cuba 4K → HD → Biasa secara automatik, dengan mesej yang jelas |
| 4 | Storan tidak tersedia (mod Peribadi) tidak dimaklumkan, jadi pengguna sangka kolaj disimpan | Mesej amaran sekali, dan juga dipaparkan dalam Kolaj Saya |
| 5 | Aksesibiliti: dialog tanpa Esc/fokus, butang warna/susun atur tanpa label, tab tanpa `aria-pressed`, toast tidak diumumkan | Semua dibetulkan, dan pintasan papan kekunci ditambah (Esc, Ctrl+Z/Y, Delete) |
| 6 | Semua teks dalam English sahaja, dan mesej ralat juga English | BM utama + butang EN/BM yang diingati |
| 7 | Tiada service worker, jadi app tidak boleh dibuka tanpa internet. Ikon pula di-cache 7 hari, jadi logo baharu lambat muncul | Service worker + `?v=versi` pada ikon |
| 8 | Versi dipaparkan dalam header | Dipindah ke footer bersama tarikh dan hak cipta |
| 9 | Fail yang tidak dapat dibaca tidak dikira dengan jelas | Mesej "N fail tidak dapat dibaca" |

## Naik taraf
- Logo baharu digunakan di seluruh app: favicon, apple-touch-icon, ikon manifest, maskable, header, skrin mula, tera air dan og-image.
- Tema daripada warna logo (emas #FCC00E, biru #1E7BEF, biru gelap #050B18), mod cerah dan gelap mengikut tetapan peranti.
- PWA: manifest, sw.js (halaman network-first, aset dan fon di-cache), headers dalam firebase.json.
- Panduan pasang: iPhone memaparkan tip "Kongsi ➜ Tambah ke Skrin Utama"; Android/PC memaparkan butang "Pasang app" (tidak dipaparkan serentak). Boleh ditutup, dan pilihan itu diingati.
- Kerja panjang (memuat gambar, menyimpan): tetingkap kemajuan, butang Batal, Wake Lock dan amaran sebelum tutup halaman.
- Struktur kod: `src\` + `src\build.js` (versi dan tarikh diisi automatik, backup setiap versi, semakan sintaks, sekatan bina semula versi yang sama). `DEPLOY.bat`: tekan Enter = empty-da840.
- Tiada library pihak ketiga, jadi `src\vendor\` tidak diperlukan (fon Google dimuatkan dari internet dan di-cache oleh sw.js).

## Keputusan ujian
| Ujian | Keputusan |
|-------|-----------|
| Pilih 4 gambar + 1 fail rosak → pemilih → kolaj | Lulus (mesej fail rosak dipaparkan) |
| Semua 8 tab, teks, kabur/piksel, pelekat, mod Bebas | Lulus |
| Buat asal / buat semula, Esc, Delete | Lulus |
| Simpan 4K (modal "Simpan ke Foto") | Lulus |
| Tukar BM ⇄ EN (footer, pratetap, tab, diingati) | Lulus |
| Batal pemilih → memori dibebaskan | Lulus |
| Laluan sandaran (salinan ujian, sudah dipadam): storan disekat, 4K gagal → 2160 px, tip iPhone sahaja | Lulus |
| Paparan 375px gelap & cerah, landskap 844×390 | Lulus |
| Live: semua ikon/manifest/sw.js = 200, SW aktif, tiada ralat konsol | Lulus |
| Semakan sintaks (build.js) | Lulus |

## Belum diuji
- iPhone dan Android sebenar (Kongsi ke Foto, tip pasang, Wake Lock, guna tanpa internet).
- Butang "Pasang app" Android: pelayar ujian tidak mencetuskan `beforeinstallprompt`.

## Perlu anda buat sendiri
1. **KerjaSempoi Admin** → https://kerjasempoi.web.app/admin → Apps → SNAP SEMPOI, tukar:
   - Version: `2.2.0`
   - Accent colour: `#FCC00E`
   - Features (EN & BM), Requirements dan Release notes 2.2.0: salin daripada
     `E:\SISTEM ONLINE\DATABASE KERJASEMPOI\src\data\seed.js` (entri `slug: 'snap-sempoi'`).
   - Tutorial "Hasilkan kolaj pertama dengan SNAP SEMPOI": langkah baharu ada dalam fail yang sama (`id: 'snap-collage'`). Langkah lama menyebut butang "Select Photos" (kini "Pilih Gambar").
2. **Shortcut skrin utama lama**: padam ikon Snap Sempoi lama, buka https://empty-da840.web.app di Safari → Kongsi → Tambah ke Skrin Utama (supaya ikon baharu muncul).
3. Kemas kini seterusnya: naikkan `version` dalam package.json, kemudian klik `DEPLOY.bat`.

## Backup
- Snap Sempoi: `backup\snap-sempoi-2.1.1-asal\` (sebelum naik taraf), `backup\snap-sempoi-2.2.0\`, `backup\SENARAI-VERSI.txt`
- KerjaSempoi: `backups\kerjasempoi-source-20261203-132231.zip`
