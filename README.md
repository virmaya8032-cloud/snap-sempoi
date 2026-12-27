# Snap Sempoi

App web (PWA) untuk membuat kolaj 1–9 gambar terus dalam pelayar. Gambar diproses dan disimpan dalam peranti pengguna sahaja.

- App: https://empty-da840.web.app
- Halaman KerjaSempoi: https://kerjasempoi.web.app/apps/snap-sempoi

## Struktur

| Lokasi | Isi |
| --- | --- |
| `src/app.js` | Logik app |
| `src/index.html`, `src/styles.css` | Paparan dan rupa |
| `src/i18n.js` | Teks BM dan English |
| `src/sw.js`, `src/manifest.webmanifest` | Sokongan offline dan pemasangan |
| `src/build.js` | Bina `src/` menjadi `public/` |

`public/` dan `backup/` tidak disimpan di sini. `public/` dijana semula oleh build.

## Bina dan uji

```
node src/build.js --dev
firebase serve --only hosting --port 5050
```

## Deploy

1. Naikkan `version` dalam `package.json`.
2. `node src/build.js`
3. `firebase deploy --only hosting`

© Veramuthutimrayan / KerjaSempoi. Hak cipta terpelihara.
