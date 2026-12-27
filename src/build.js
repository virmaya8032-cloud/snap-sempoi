// Snap Sempoi — build: src\  ->  public\   (+ backup setiap versi)
//   node src/build.js         build penuh + backup\snap-sempoi-<versi>\ + baris dalam backup\SENARAI-VERSI.txt
//   node src/build.js --dev   build untuk ujian lokal sahaja (tiada backup)
// Nombor versi: "version" dalam package.json. Naikkan untuk SETIAP kemas kini yang di-deploy.
"use strict";
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const vm = require("vm");

const ROOT = path.resolve(__dirname, "..");
const SRC = __dirname;
const PUB = path.join(ROOT, "public");
const BACKUP = path.join(ROOT, "backup");
const DEV = process.argv.includes("--dev");
const NAME = "snap-sempoi";

const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8"));
const VERSION = String(pkg.version || "").trim();
if (!/^\d+\.\d+(\.\d+)?$/.test(VERSION)) fail(`Versi tidak sah dalam package.json: "${VERSION}"`);

function fail(msg){ console.error("\n[BUILD GAGAL] " + msg + "\n"); process.exit(1); }
const read = f => fs.readFileSync(path.join(SRC, f), "utf8");
const pad = n => String(n).padStart(2, "0");
const now = new Date();
const today = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;

function walk(dir, base = dir, out = []){
  for (const e of fs.readdirSync(dir, {withFileTypes: true}).sort((a, b) => a.name.localeCompare(b.name))){
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, base, out); else out.push(path.relative(base, p));
  }
  return out;
}
function srcHash(){
  const h = crypto.createHash("sha256");
  for (const f of walk(SRC)){ h.update(f.replace(/\\/g, "/")); h.update(fs.readFileSync(path.join(SRC, f))); }
  h.update(VERSION);
  return h.digest("hex").slice(0, 16);
}
function copyDir(from, to){
  fs.mkdirSync(to, {recursive: true});
  for (const e of fs.readdirSync(from, {withFileTypes: true})){
    const a = path.join(from, e.name), b = path.join(to, e.name);
    if (e.isDirectory()) copyDir(a, b); else fs.copyFileSync(a, b);
  }
}

// ---- Versi yang sama tidak boleh dibina semula dengan kandungan berbeza ----
const hash = srcHash();
const bdir = path.join(BACKUP, `${NAME}-${VERSION}`);
let BUILD_DATE = today, reuse = false;
if (!DEV && fs.existsSync(bdir)){
  let info = null;
  try { info = JSON.parse(fs.readFileSync(path.join(bdir, "BUILD-INFO.json"), "utf8")); } catch(e){}
  if (!info || info.srcHash !== hash)
    fail(`Versi ${VERSION} sudah pernah dibina dengan kandungan berbeza (${path.relative(ROOT, bdir)}).\n` +
         `Naikkan "version" dalam package.json (contoh ${VERSION} -> ${VERSION.replace(/(\d+)$/, n => +n + 1)}), kemudian build semula.`);
  BUILD_DATE = info.date; reuse = true;
}

// ---- Jana fail ----
const fill = s => s.split("__VERSION__").join(VERSION).split("__BUILD_DATE__").join(BUILD_DATE).split("__YEAR__").join(BUILD_DATE.slice(0, 4));
// Fon dalam app (src\vendor\fonts) — tiada pergantungan pada Google Fonts semasa digunakan
const FONT_DIR = path.join(SRC, "vendor", "fonts");
const fontFiles = fs.readdirSync(FONT_DIR).filter(f => f.endsWith(".woff2")).sort();
const nunito = fontFiles.find(f => /^Nunito-latin-\d/.test(f));
if (!nunito) fail("Fon Nunito tiada dalam src/vendor/fonts");
const css = fs.readFileSync(path.join(FONT_DIR, "fonts.css"), "utf8") + "\n" + read("styles.css");
const js = fill(read("i18n.js") + "\n" + read("app.js"));
const sw = fill(read("sw.js")).replace("__FONT_FILES__", () => JSON.stringify(fontFiles.map(f => "fonts/" + f)));
let html = fill(read("index.html")).replace("__NUNITO__", nunito);
if (!html.includes("/*__CSS__*/") || !html.includes("//__JS__")) fail("Penanda /*__CSS__*/ atau //__JS__ tiada dalam src/index.html");
html = html.replace("/*__CSS__*/", () => css).replace("//__JS__", () => js);
const manifest = fill(read("manifest.webmanifest"));

// Semakan sintaks
try { new vm.Script(js, {filename: "app.js"}); } catch(e){ fail("Ralat sintaks dalam app.js / i18n.js: " + e.message); }
try { new vm.Script(sw, {filename: "sw.js"}); } catch(e){ fail("Ralat sintaks dalam sw.js: " + e.message); }
try { JSON.parse(manifest); } catch(e){ fail("manifest.webmanifest bukan JSON sah: " + e.message); }
for (const k of Object.keys(vm.runInNewContext(read("i18n.js") + ";I18N").ms)){
  if (!(k in vm.runInNewContext(read("i18n.js") + ";I18N").en)) fail(`Teks "${k}" tiada terjemahan EN dalam i18n.js`);
}
const left = (html + sw + manifest).match(/__(VERSION|BUILD_DATE|YEAR)__/);
if (left) fail("Penanda tidak diganti: " + left[0]);

// kosongkan isi public\ (folder itu sendiri dikekalkan — mungkin sedang dibuka oleh pelayan lokal)
fs.mkdirSync(PUB, {recursive: true});
for (const e of fs.readdirSync(PUB)) fs.rmSync(path.join(PUB, e), {recursive: true, force: true, maxRetries: 3});
fs.mkdirSync(path.join(PUB, "icons"), {recursive: true});
fs.writeFileSync(path.join(PUB, "index.html"), html);
fs.writeFileSync(path.join(PUB, "sw.js"), sw);
fs.writeFileSync(path.join(PUB, "manifest.webmanifest"), manifest);
fs.writeFileSync(path.join(PUB, "version.json"), JSON.stringify({version: VERSION, date: BUILD_DATE}) + "\n");
copyDir(path.join(SRC, "icons"), path.join(PUB, "icons"));
fs.mkdirSync(path.join(PUB, "fonts"), {recursive: true});
for (const f of fontFiles) fs.copyFileSync(path.join(FONT_DIR, f), path.join(PUB, "fonts", f));
console.log(`[build] public\\ dijana: Snap Sempoi v${VERSION} (${BUILD_DATE})${DEV ? " [dev]" : ""}`);

// ---- Backup setiap versi ----
if (!DEV && !reuse){
  copyDir(PUB, path.join(bdir, "public"));
  copyDir(SRC, path.join(bdir, "src"));
  fs.copyFileSync(path.join(ROOT, "package.json"), path.join(bdir, "package.json"));
  fs.copyFileSync(path.join(ROOT, "firebase.json"), path.join(bdir, "firebase.json"));
  fs.writeFileSync(path.join(bdir, "BUILD-INFO.json"), JSON.stringify({version: VERSION, date: BUILD_DATE, builtAt: now.toISOString(), srcHash: hash}, null, 2));
  const stamp = `${today} ${pad(now.getHours())}:${pad(now.getMinutes())}`;
  const list = path.join(BACKUP, "SENARAI-VERSI.txt");
  if (!fs.existsSync(list)) fs.writeFileSync(list, "VERSI | TARIKH-MASA BUILD | FOLDER\n");
  fs.appendFileSync(list, `${VERSION} | ${stamp} | backup\\${NAME}-${VERSION}\n`);
  console.log(`[build] backup: backup\\${NAME}-${VERSION}\\  (+ SENARAI-VERSI.txt)`);
} else if (reuse) console.log(`[build] versi ${VERSION} sama seperti backup sedia ada — backup tidak diulang`);
