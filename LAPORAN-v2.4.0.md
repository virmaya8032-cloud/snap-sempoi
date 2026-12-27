# Snap Sempoi v2.4.0 — Laman utama (3 Disember 2026)

Live: https://empty-da840.web.app  ·  KerjaSempoi: https://kerjasempoi.web.app/apps/snap-sempoi

## Yang berubah
- App kini dibuka di **laman utama**, bukan terus ke kolaj terakhir. Laman utama mengandungi:
  - butang **Kolaj Baharu**
  - kad **Sambung kolaj terakhir** (gambar kecil, bilangan gambar, tarikh)
  - **Kolaj Saya**: 8 kolaj terbaru dan pautan "Lihat semua"
  - **Mula pantas**: Story / Status 9:16, Ucapan perayaan (8 templat; templat dipasang secara automatik selepas pilih gambar), Sebelum / Selepas
- **Ketik logo** dalam editor untuk kembali ke laman utama. Kolaj disimpan dahulu.
- **Pengecualian 15 minit:** jika app dibuka semula dalam masa 15 minit selepas suntingan terakhir (contohnya Safari iPhone memuat semula app selepas beralih ke WhatsApp), kolaj itu terus dibuka. Jika pengguna kembali ke laman utama sendiri, pengecualian ini tidak berlaku.

## Ujian
| Ujian | Keputusan |
|-------|-----------|
| Buka app > 15 minit selepas suntingan → laman utama | Lulus |
| Sunting, muat semula halaman (< 15 minit) → kolaj terus dibuka | Lulus |
| Sambung kolaj terakhir, logo → laman utama | Lulus |
| Ucapan perayaan → Gong Xi Fa Cai → pilih 3 gambar → templat dipasang | Lulus |
| 375 gelap, 466×678 cerah (skrin luar iPhone Duo) | Lulus |
| Live: v2.4.0, SW aktif, cache 2.3.0 dibuang, tiada ralat konsol | Lulus |
| KerjaSempoi: versi 2.4.0, ciri, nota 2.4.0, tutorial langkah 1 "Kolaj Baharu", tangkapan skrin baharu | Lulus |

## Backup
- `backup\snap-sempoi-2.4.0\`
- KerjaSempoi: `backups\kerjasempoi-source-20261203-164155.zip`
