# Snap Sempoi

Make photo collages in seconds, right in your browser. Snap Sempoi is a web app (PWA) that works on phones, tablets, foldables and computers. Your photos are processed and saved on your own device; they are not uploaded.

**Try it: https://empty-da840.web.app**

![Snap Sempoi home screen on a computer](docs/home-desktop.webp)

## Features

- Collage layouts for 1–9 photos, a Freestyle mode and 6 aspect ratios
- Replace, swap, rotate, flip, filter or delete each photo
- Filter presets, plus brightness, contrast, saturation and warmth
- Spacing, corners, shadow, frame colour, patterned and blurred backgrounds
- Text in 10 built-in fonts, ready-made greeting templates and 400+ stickers
- Privacy tools: blur, pixelate and black bar
- Save as JPG or PNG, up to 3840 px, including Story / Status 9:16
- Remembers your last style and applies it to every new collage
- Dark and light themes, English and Bahasa Melayu
- Installs to your home screen and works offline

## How to use it

1. Open the app and tap **New Collage**.
2. Pick 1–9 photos, then choose a layout.
3. Edit with the tabs at the bottom (Layout, Ratio, Filter, Border, BG, Text, Blur, Sticker).
4. Tap **Save**.

To install it on an iPhone, open the app in Safari, then Share → **Add to Home Screen**. On Android or a computer, use the **Install app** button when it appears.

## Run it on your computer

You need [Node.js](https://nodejs.org) and the [Firebase CLI](https://firebase.google.com/docs/cli). The build itself has no dependencies.

```
git clone https://github.com/virmaya8032-cloud/snap-sempoi.git
cd snap-sempoi
node src/build.js --dev
firebase serve --only hosting --port 5050 --project YOUR_PROJECT_ID
```

Then open http://localhost:5050. The built app in `public/` is plain static files, so any static web server also works.

## Deploy

1. Raise `version` in `package.json`. The build refuses to rebuild a released version with different content.
2. Run `node src/build.js`. It creates `public/` and keeps a copy of the version in `backup/`.
3. Run `firebase deploy --only hosting --project YOUR_PROJECT_ID`.

`.firebaserc` points to the official Snap Sempoi project, so always pass your own project ID.

## Project structure

| Path | What it is |
| --- | --- |
| `src/app.js` | App logic |
| `src/index.html`, `src/styles.css` | Markup and styling |
| `src/i18n.js` | All text, in English and Bahasa Melayu |
| `src/sw.js`, `src/manifest.webmanifest` | Offline support and installation |
| `src/build.js` | Builds `src/` into `public/` |
| `src/vendor/fonts/` | Bundled fonts |

Comments in the code and messages from the build script are in Bahasa Melayu.

See [CHANGELOG.md](CHANGELOG.md) for the version history.

## Copyright

© 2026 Veramuthutimrayan / [KerjaSempoi](https://kerjasempoi.web.app/apps/snap-sempoi). All rights reserved.
