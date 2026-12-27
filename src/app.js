(() => {
  // Diisi automatik oleh src/build.js — jangan tukar dengan tangan.
  const VERSION = "__VERSION__", BUILD_DATE = "__BUILD_DATE__";

  // ================= Bahasa (BM utama, EN pilihan; diingati) =================
  const LS = {
    get(k, d){ try { const v = localStorage.getItem(k); return v == null ? d : v; } catch(e){ return d; } },
    set(k, v){ try { localStorage.setItem(k, v); } catch(e){} },
  };
  // Lalai: English. Kunci baharu "snap-lang2" (v2.4.2) supaya pilihan BM lama sebelum English jadi lalai tidak lagi dipakai.
  let lang = LS.get("snap-lang2", "en"); if (!I18N[lang]) lang = "en";
  function t(k, v){
    let s = I18N[lang][k] ?? I18N.ms[k] ?? k;
    if (v && typeof s === "string") s = s.replace(/\{(\w+)\}/g, (m, n) => v[n] ?? m);
    return s;
  }
  const nPhotos = n => n === 1 ? t("photo1") : t("photosN", {n});
  const locale = () => lang === "ms" ? "ms-MY" : "en-GB";
  const fmtDate = d => { try { return new Date(d.length === 10 ? d + "T12:00:00" : d).toLocaleDateString(locale(), {day:"numeric", month:"long", year:"numeric"}); } catch(e){ return d; } };

  // ================= Data =================
  const G = (cols, rows) => { const o=[]; for (let r=0;r<rows;r++) for (let c=0;c<cols;c++) o.push([c/cols, r/rows, 1/cols, 1/rows]); return o; };
  const LAYOUTS = [
    [[0,0,1,1]],
    [[0,0,.5,1],[.5,0,.5,1]], [[0,0,1,.5],[0,.5,1,.5]], [[0,0,.62,1],[.62,0,.38,1]],
    [[0,0,.5,1],[.5,0,.5,.5],[.5,.5,.5,.5]], [[0,0,1,.5],[0,.5,.5,.5],[.5,.5,.5,.5]], [[0,0,.5,.5],[.5,0,.5,.5],[0,.5,1,.5]],
    [[0,0,.5,.5],[0,.5,.5,.5],[.5,0,.5,1]], G(3,1), G(1,3),
    G(2,2), [[0,0,1,.62],[0,.62,1/3,.38],[1/3,.62,1/3,.38],[2/3,.62,1/3,.38]], [[0,0,.62,1],[.62,0,.38,1/3],[.62,1/3,.38,1/3],[.62,2/3,.38,1/3]],
    [[0,0,1/3,.38],[1/3,0,1/3,.38],[2/3,0,1/3,.38],[0,.38,1,.62]], G(4,1), G(1,4),
    [[0,0,.5,.5],[.5,0,.5,.5],[0,.5,1/3,.5],[1/3,.5,1/3,.5],[2/3,.5,1/3,.5]],
    [[0,0,.5,1],[.5,0,.25,.5],[.75,0,.25,.5],[.5,.5,.25,.5],[.75,.5,.25,.5]],
    [[0,0,1,.5],[0,.5,.25,.5],[.25,.5,.25,.5],[.5,.5,.25,.5],[.75,.5,.25,.5]],
    [[0,0,.5,1/3],[.5,0,.5,1/3],[0,1/3,1,1/3],[0,2/3,.5,1/3],[.5,2/3,.5,1/3]],
    G(3,2), G(2,3),
    [[0,0,2/3,2/3],[2/3,0,1/3,1/3],[2/3,1/3,1/3,1/3],[0,2/3,1/3,1/3],[1/3,2/3,1/3,1/3],[2/3,2/3,1/3,1/3]],
    [[0,0,.6,.6],[.6,0,.4,.3],[.6,.3,.4,.3],[0,.6,.3,.4],[.3,.6,.3,.4],[.6,.6,.4,.4]],
    [[0,0,.5,.4],[.5,0,.5,.4],[0,.4,1/3,.3],[1/3,.4,1/3,.3],[2/3,.4,1/3,.3],[0,.7,.5,.3],[.5,.7,.5,.3]],
    [[0,0,.5,1],[.5,0,.25,1/3],[.75,0,.25,1/3],[.5,1/3,.25,1/3],[.75,1/3,.25,1/3],[.5,2/3,.25,1/3],[.75,2/3,.25,1/3]],
    [[0,0,1/3,.35],[1/3,0,1/3,.35],[2/3,0,1/3,.35],[0,.35,1,.3],[0,.65,1/3,.35],[1/3,.65,1/3,.35],[2/3,.65,1/3,.35]],
    G(2,4), G(4,2),
    [[0,0,1/3,1/3],[1/3,0,1/3,1/3],[2/3,0,1/3,1/3],[0,1/3,.5,1/3],[.5,1/3,.5,1/3],[0,2/3,1/3,1/3],[1/3,2/3,1/3,1/3],[2/3,2/3,1/3,1/3]],
    G(3,3),
    [[0,0,.5,.5],[.5,0,.25,.25],[.75,0,.25,.25],[.5,.25,.25,.25],[.75,.25,.25,.25],[0,.5,1/3,.5],[1/3,.5,1/3,.5],[2/3,.5,1/3,.25],[2/3,.75,1/3,.25]],
  ];
  const MAXN = 9;
  const RATIOS = [["1:1",1,1],["4:5",4,5],["3:4",3,4],["9:16",9,16],["16:9",16,9],["4:3",4,3]];
  // Palet mengikut logo: emas, biru elektrik, biru gelap, perak
  const COLORS = ["#ffffff","#F4F6FA","#FFF3CC","#FCC00E","#E0A100","#E3EEFF","#7DB3FF","#1E7BEF","#0052CC","#0B1F3F","#050B18","#000000",
    "linear-gradient:#0052CC:#FCC00E","linear-gradient:#FCC00E:#FFF3CC","linear-gradient:#050B18:#1E7BEF","linear-gradient:#FFF3CC:#E3EEFF"];
  const TCOLORS = ["#ffffff","#000000","#FCC00E","#1E7BEF","#FF3B30","#FF9500","#FFCC00","#34C759","#00C7BE","#30B0FF","#5856D6","#AF52DE","#FF2D92","#A2845E","#8E8E93","#FFF3CC","#E3EEFF","#7A1F1F","#0B5D3B"];
  const FONTS = [["Nunito","900"],["Bebas Neue","400"],["Anton","400"],["Bangers","400"],["Pacifico","400"],["Lobster","400"],["Dancing Script","700"],["Caveat","700"],["Permanent Marker","400"],["Playfair Display","800"]];
  const EMOJI_FONT = `"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`;
  const E = str => str.trim().split(/\s+/);
  const STICKERS = {
    love: E("❤️ 🧡 💛 💚 💙 💜 🤍 🖤 💖 💕 💞 💓 💗 💘 💝 😍 🥰 😘 😻 💐 🌹 🌷 💌 💋 🫶 🤟"),
    fun: E("😂 🤣 😆 😎 🤩 🥳 😜 🤪 😇 🤗 🤭 😏 🙈 🙉 🙊 😱 🥺 😭 😴 🤯 👍 👏 🙌 ✌️ 🤙 💪 🔥 💥 👀 🫠"),
    raya: E("🌙 ☪️ 🕌 🕋 🤲 🪔 🏮 🎆 ✨ 💚 🍛 🍚 🥥 🍗 🫖 🍪 🧁 💵 🧧 🕯️ ⭐ 🌟 🎇 🤝"),
    cny: E("🧧 🏮 🐉 🐲 🍊 🎆 🎇 🧨 🥟 🍜 🥢 🀄 💰 🪙 🌸 🎋 🐍 🐴 🎊 ❤️ 💮 🍵"),
    deepavali: E("🪔 🕯️ ✨ 🎆 🎇 🌸 🌺 🌼 🏵️ 🙏 🍬 🍮 🥥 🛕 🌟 💫 🎨 🧡 💛 🪷"),
    merdeka: E("🇲🇾 🎆 🎇 💪 🫡 🏳️ 🎉 ⭐ 🌙 🐯 🌺 💙 ❤️ 💛 🏆 🙌 🕊️ 🎺 🥁 🏟️"),
    birthday: E("🎂 🍰 🧁 🎉 🎊 🎈 🎁 🥳 🕯️ 🎀 🪅 🍭 🍬 🍫 🎶 👑 🥂 🍾 ✨ 💝"),
    wedding: E("💍 💒 👰 🤵 💐 🥂 💌 🕊️ 💞 💕 🌹 🌸 🎀 🍾 🎶 💎 🤍 ✨ 🫶 🎊"),
    party: E("🎉 🎊 🎈 🎁 🥂 🍻 🎶 🎵 🎤 🎧 🪩 💃 🕺 ✨ 🌟 💫 🏆 🥇 🎀 🪅 🎇 🎆"),
    travel: E("✈️ 🏖️ 🌴 🌅 🏝️ 🗺️ 📸 🚗 🏍️ 🚆 🚌 🚢 ⛵ 🏔️ ⛰️ 🏕️ ⛱️ 🧳 🌍 🗼 🕌 🏙️ 🌉 🎡 🧭 🎒"),
    food: E("🍜 🍛 🍚 🍗 🍖 🍤 🦐 🦀 🐟 🍳 🥚 🍔 🍟 🍕 🌭 🌮 🍩 🍰 🍦 🍨 🧋 ☕ 🍵 🥤 🍉 🥭 🍌 🍍 🥥 🌶️"),
    animals: E("🐱 🐶 🐰 🐹 🐻 🐼 🐨 🐯 🦁 🐮 🐷 🐸 🐵 🐔 🐧 🐦 🦆 🦉 🐢 🐠 🐬 🐳 🦋 🐝 🐞 🦄 🐘 🦒"),
    nature: E("🌸 🌺 🌻 🌼 🌷 🌹 🥀 🌱 🌿 🍀 🍁 🍂 🌴 🌵 🌳 🌲 🍄 🌾 🪴 🌊 🏞️ 🌋 🪨 🐚"),
    weather: E("☀️ 🌤️ ⛅ ☁️ 🌦️ 🌧️ ⛈️ 🌩️ 🌈 ☔ ⚡ ❄️ ☃️ 🌪️ 🌫️ 🌙 🌛 ⭐ 🌟 💧 🔥 🌡️"),
    sport: E("⚽ 🏀 🏈 ⚾ 🎾 🏐 🏸 🏓 🥅 🏒 🏏 ⛳ 🥊 🥋 🏊 🚴 🏃 🧘 🏋️ 🏆 🥇 🥈 🥉 🎯 🛹"),
    school: E("📚 📖 ✏️ 🖊️ 📝 📐 📏 🎒 🏫 🎓 🧮 🔬 💻 🖥️ 📱 📊 📈 📅 📌 📎 ✂️ 🗂️ 💼 ☕ 💡 ✅"),
    business: E("🛍️ 🛒 🏷️ 💰 💵 💳 🧾 📦 🚚 🎁 💯 🔥 ⭐ 🆕 🆓 🔝 ✅ 📢 📣 📞 💬 👉 👈 ⏰ 🎯 🤝"),
    symbols: E("⭐ ✅ ❌ ❗ ❓ ‼️ ⁉️ 💯 ➡️ ⬅️ ⬆️ ⬇️ ↗️ 🔄 📍 💬 💭 🗯️ 🔴 🟠 🟡 🟢 🔵 🟣 ⚫ ⚪ ❤️‍🔥 ✔️ ✖️ ➕"),
  };
  // Templat teks sedia (teks dari i18n "tpls"): gaya + pelekat tambahan
  const TEMPLATES = [
    ["raya","🌙",{font:"Dancing Script", color:"#FCC00E", stroke:"#0B5D3B", y:.16, size:84}, [["🌙",.12,.08],["🕌",.88,.9]]],
    ["cny","🧧",{font:"Playfair Display", color:"#FFCC00", label:"#C8102E", y:.14, size:92}, [["🏮",.1,.1],["🏮",.9,.1]]],
    ["deepavali","🪔",{font:"Dancing Script", color:"#FF9500", stroke:"#5A1E00", y:.15, size:92}, [["🪔",.5,.9]]],
    ["merdeka","🇲🇾",{font:"Anton", color:"#ffffff", label:"#0052CC", y:.12, size:84}, [["🇲🇾",.88,.88]]],
    ["birthday","🎂",{font:"Pacifico", color:"#FF2D92", stroke:"#ffffff", y:.14, size:96}, [["🎂",.12,.88],["🎉",.88,.88]]],
    ["wedding","💍",{font:"Dancing Script", color:"#ffffff", y:.86, size:92}, [["💍",.5,.72]]],
    ["grad","🎓",{font:"Bebas Neue", color:"#FCC00E", stroke:"#0B1F3F", y:.14, size:110}, [["🎓",.88,.88]]],
    ["thanks","🙏",{font:"Caveat", color:"#ffffff", y:.88, size:110}, []],
    ["sale","🏷️",{font:"Bangers", color:"#ffffff", label:"#FF3B30", y:.12, size:110, rot:-4}, [["🔥",.12,.88]]],
    ["newItem","🆕",{font:"Bangers", color:"#0A1222", label:"#FCC00E", x:.82, y:.1, size:100, rot:8}, []],
    ["beforeAfter","↔️",{font:"Bebas Neue", color:"#ffffff", label:"#000000", size:80}, []],
    ["family","👨‍👩‍👧",{font:"Lobster", color:"#ffffff", y:.88, size:96}, [["❤️",.5,.12]]],
  ];
  // Latar bercorak: [jenis, warna asas, warna corak]
  const PATTERNS = [["dots","#FFF3CC","#FCC00E"],["dots","#050B18","#1E7BEF"],["dots","#ffffff","#FFB3C7"],["stripes","#E3EEFF","#7DB3FF"],["stripes","#FFF3CC","#FCC00E"],
    ["stripes","#0B1F3F","#16305C"],["grid","#ffffff","#BFD6F6"],["grid","#FBF7EE","#E7D9B8"],["checker","#ffffff","#EEF1F6"],["checker","#FFD6E0","#ffffff"],
    ["checker","#050B18","#0B1F3F"],["paper","#FBF7EE","#B8AD95"],["paper","#F4F6FA","#9AA6B8"],["hearts","#FFE4EC","#FF7AA2"],["stars","#0B1F3F","#FCC00E"]];
  const PRESETS = {
    none:{}, vivid:{s:.35,c:.15}, warm:{w:.3,s:.08}, cool:{w:-.3}, bw:{s:-1,c:.12}, vintage:{sepia:.55,fade:.15,c:-.05,w:.08},
    fade:{fade:.22,c:-.18,s:-.18}, drama:{c:.38,s:-.28,b:-.04}, pop:{s:.55,c:.05,b:.03},
  };
  const NOF = () => ({preset:"none", bright:0, contrast:0, sat:0, warmth:0});
  const FRAME_COLORS = ["#ffffff","#000000","#FCC00E","#1E7BEF","#0B1F3F","#FFD6E0","#C8F2DC","#BFE3FF","#FF3B30","#FFF3CC","#8E8E93"];
  const UI_GOLD = "#FCC00E", UI_INK = "#0A1222", UI_SWAP = "#5AA9FF";

  const DEFAULTS = () => ({mode:"grid", layout: LAYOUTS.findIndex(L => L.length === 4), gap:12, rad:8, shadow:0, bg:"#ffffff", frameW:0, frameColor:"#ffffff"});
  const state = Object.assign(DEFAULTS(), {ratio:0, cells:[], texts:[], sel:-1, selText:-1, swapFrom:-1, pid:null});
  const IMG = new Map();            // image id -> canvas (full size)
  const savedImgs = new Set();      // image ids already in IndexedDB
  let guideX = false, guideY = false;

  // ================= Helpers =================
  const $ = id => document.getElementById(id);
  const cv = $("cv"), ctx = cv.getContext("2d"), stage = $("stage");
  let viewW = 300, viewH = 300, dpr = 1;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const uid = () => (crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2));
  function toast(msg){
    const el = $("toast"); el.textContent = msg; el.classList.add("show"); clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.remove("show"), Math.min(5000, 1600 + msg.length * 35));
  }
  const settings = (() => { try { return Object.assign({q:2160, wm:false, fmt:"jpg"}, JSON.parse(LS.get("snap-settings", "{}"))); } catch(e){ return {q:2160, wm:false, fmt:"jpg"}; } })();
  const saveSettings = () => LS.set("snap-settings", JSON.stringify(settings));
  // Gaya terakhir pengguna (lihat "Gaya kekal" di bawah)
  const STYLE_KEY = "snap-style";
  let savedStyle = (() => { try { const o = JSON.parse(LS.get(STYLE_KEY, "null")); return o && typeof o === "object" ? o : null; } catch(e){ return null; } })();
  applySavedRatio();
  const photos = () => state.mode === "free" ? state.cells.filter(Boolean) : state.cells.slice(0, LAYOUTS[state.layout].length).filter(Boolean);
  function ensureCells(){ if (state.mode !== "grid") return; const n = LAYOUTS[state.layout].length; while (state.cells.length < n) state.cells.push(null); }
  const scaleFor = (W,H) => Math.min(W,H)/1080;

  // ================= Kerja panjang: tetingkap sibuk, Batal, Wake Lock, amaran keluar =================
  let busyJob = null, wakeLock = null;
  async function keepAwake(on){
    try {
      if (on && "wakeLock" in navigator && !wakeLock){ wakeLock = await navigator.wakeLock.request("screen"); wakeLock.addEventListener?.("release", () => { wakeLock = null; }); }
      else if (!on && wakeLock){ const w = wakeLock; wakeLock = null; await w.release(); }
    } catch(e){ wakeLock = null; }
  }
  function startBusy(msg){
    const job = {cancelled:false}; busyJob = job;
    $("busyMsg").textContent = msg; $("busy").hidden = false; keepAwake(true);
    setTimeout(() => $("busyCancel").focus({preventScroll:true}), 30);
    return job;
  }
  const setBusy = msg => { $("busyMsg").textContent = msg; };
  function endBusy(job){ if (busyJob !== job) return; busyJob = null; $("busy").hidden = true; keepAwake(false); }
  $("busyCancel").onclick = () => { if (busyJob){ busyJob.cancelled = true; endBusy(busyJob); toast(t("cancelled")); } };
  window.addEventListener("beforeunload", e => { if (busyJob){ e.preventDefault(); e.returnValue = t("leaveWarn"); return e.returnValue; } });
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible" && busyJob) keepAwake(true); });

  // ================= Geometry =================
  function cellRects(W, H, scale, layout = state.layout){
    const g = state.gap * scale, eps = 1e-6;
    return LAYOUTS[layout].map(([x,y,w,h]) => {
      const x0 = x*W + (x < eps ? g : g/2), y0 = y*H + (y < eps ? g : g/2);
      const x1 = (x+w)*W - (x+w > 1-eps ? g : g/2), y1 = (y+h)*H - (y+h > 1-eps ? g : g/2);
      return {x:x0, y:y0, w:Math.max(1,x1-x0), h:Math.max(1,y1-y0)};
    });
  }
  function roundRect(c, x, y, w, h, r){
    r = Math.max(0, Math.min(r, w/2, h/2));
    c.beginPath(); c.moveTo(x+r,y); c.arcTo(x+w,y,x+w,y+h,r); c.arcTo(x+w,y+h,x,y+h,r);
    c.arcTo(x,y+h,x,y,r); c.arcTo(x,y,x+w,y,r); c.closePath();
  }
  function orient(cell){ const im = cell.img, rot = cell.rot % 180 !== 0; return {iw: rot ? im.height : im.width, ih: rot ? im.width : im.height}; }
  function imgDims(cell, r){ const {iw, ih} = orient(cell); const s = Math.max(r.w/iw, r.h/ih) * cell.zoom; return {dw: iw*s, dh: ih*s, s}; }
  function freeSize(cell, W){ const {iw, ih} = orient(cell); const w = cell.fw * W; return {w, h: w*ih/iw}; }

  // ================= Filters (pixel based — works on iPhone Safari) =================
  const isNeutral = f => !f || (f.preset === "none" && !f.bright && !f.contrast && !f.sat && !f.warmth);
  function filterPixels(data, f){
    const p = PRESETS[f.preset] || {};
    const b = (p.b||0) + f.bright/100*0.35, c = (p.c||0) + f.contrast/100*0.6, s = (p.s||0) + f.sat/100, w = (p.w||0) + f.warmth/100*0.35;
    const sepia = p.sepia||0, fade = p.fade||0, B = b*255, C = 1+c, S = 1+s, Wr = w*45;
    for (let i = 0; i < data.length; i += 4){
      let r = data[i], g = data[i+1], bl = data[i+2];
      r += B; g += B; bl += B;
      r = (r-128)*C+128; g = (g-128)*C+128; bl = (bl-128)*C+128;
      const l = 0.299*r + 0.587*g + 0.114*bl;
      r = l + (r-l)*S; g = l + (g-l)*S; bl = l + (bl-l)*S;
      r += Wr; bl -= Wr;
      if (sepia){ const sr = .393*r+.769*g+.189*bl, sg = .349*r+.686*g+.168*bl, sb = .272*r+.534*g+.131*bl;
        r = r*(1-sepia)+sr*sepia; g = g*(1-sepia)+sg*sepia; bl = bl*(1-sepia)+sb*sepia; }
      if (fade){ r += fade*80*(1-r/255); g += fade*80*(1-g/255); bl += fade*80*(1-bl/255); }
      data[i] = r; data[i+1] = g; data[i+2] = bl;
    }
  }
  function processed(src, f, maxSide){
    const k = Math.min(1, maxSide / Math.max(src.width, src.height));
    const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(src.width*k)); c.height = Math.max(1, Math.round(src.height*k));
    const x = c.getContext("2d"); x.drawImage(src, 0, 0, c.width, c.height);
    if (!isNeutral(f)){ const d = x.getImageData(0,0,c.width,c.height); filterPixels(d.data, f); x.putImageData(d,0,0); }
    return c;
  }
  const FCACHE = new Map();
  function srcFor(cell, maxSide){
    if (isNeutral(cell.f)) return cell.img;
    const key = cell.id + "|" + maxSide, sig = JSON.stringify(cell.f), hit = FCACHE.get(key);
    if (hit && hit.sig === sig) return hit.c;
    if (hit) hit.c.width = hit.c.height = 0;
    const c = processed(cell.img, cell.f, maxSide); FCACHE.set(key, {sig, c}); return c;
  }
  const THUMB = new Map();
  function thumbSrc(cell){ let tb = THUMB.get(cell.id); if (!tb){ tb = processed(cell.img, NOF(), 140); THUMB.set(cell.id, tb); } return tb; }
  const BLUR = new Map();
  function blurSrc(id){
    let b = BLUR.get(id); if (b) return b;
    const img = IMG.get(id); if (!img) return null;
    const a = document.createElement("canvas"), k = 48/Math.max(img.width,img.height);
    a.width = Math.max(2, Math.round(img.width*k)); a.height = Math.max(2, Math.round(img.height*k));
    const ax = a.getContext("2d"); ax.imageSmoothingQuality = "high"; ax.drawImage(img, 0, 0, a.width, a.height);
    const s = document.createElement("canvas"), k2 = 14/Math.max(a.width,a.height);
    s.width = Math.max(2, Math.round(a.width*k2)); s.height = Math.max(2, Math.round(a.height*k2));
    s.getContext("2d").drawImage(a, 0, 0, s.width, s.height);
    b = document.createElement("canvas"); b.width = 320; b.height = Math.max(2, Math.round(320*img.height/img.width));
    const bx = b.getContext("2d"); bx.imageSmoothingQuality = "high"; bx.drawImage(s, 0, 0, b.width, b.height);
    BLUR.set(id, b); return b;
  }

  // ===== Ingatan: buang imej & cache yang tidak lagi digunakan (penting untuk iPhone) =====
  let pendingPool = null;           // gambar dalam pemilih kolaj yang belum dipilih
  function liveIds(){
    const keep = new Set();
    state.cells.forEach(c => c && keep.add(c.id));
    for (const h of hist){ try { (JSON.parse(h).cells || []).forEach(m => m && keep.add(m.id)); } catch(e){} }
    if (pendingPool) pendingPool.forEach(id => keep.add(id));
    return keep;
  }
  const dropCanvas = c => { if (c && c.width !== undefined){ c.width = 0; c.height = 0; } };
  function pruneCaches(){
    if (busyJob) return;
    const keep = liveIds();
    for (const id of [...IMG.keys()]) if (!keep.has(id)){ dropCanvas(IMG.get(id)); IMG.delete(id); }
    for (const [id, c] of [...THUMB]) if (!keep.has(id)){ dropCanvas(c); THUMB.delete(id); }
    for (const [id, c] of [...BLUR]) if (!keep.has(id)){ dropCanvas(c); BLUR.delete(id); }
    for (const [k, v] of [...FCACHE]) if (!keep.has(k.split("|")[0])){ dropCanvas(v.c); FCACHE.delete(k); }
  }
  function dropExportCache(){ for (const [k, v] of [...FCACHE]) if (+k.split("|")[1] > 1400){ dropCanvas(v.c); FCACHE.delete(k); } }

  // ================= Text & sticker items =================
  const isTextKind = x => !!x && (!x.kind || x.kind === "text");
  const kindTab = x => x?.kind === "sticker" ? "sticker" : x?.kind === "blur" ? "blur" : "text";
  const fontWeight = f => (FONTS.find(x => x[0] === f) || [f,"700"])[1];
  function setFont(c, tx, fs){ c.font = tx.kind === "sticker" ? `${fs}px ${EMOJI_FONT}` : `${fontWeight(tx.font)} ${fs}px "${tx.font}", Nunito, sans-serif`; }
  function tMetrics(c, tx, scale){
    const fs = tx.size * scale; setFont(c, tx, fs);
    const lines = tx.text.split("\n"), lh = fs * 1.18;
    const w = Math.max(fs*0.5, ...lines.map(l => c.measureText(l || " ").width));
    const h = lines.length * lh, pad = tx.label && tx.label !== "none" ? fs*0.28 : fs*0.08;
    return {fs, lh, lines, w, h, pad};
  }
  function drawText(c, tx, W, H, scale){
    const m = tMetrics(c, tx, scale), sticker = tx.kind === "sticker";
    c.save(); c.translate(tx.x*W, tx.y*H); c.rotate(tx.rot*Math.PI/180);
    if (!sticker && tx.label !== "none"){ c.fillStyle = tx.label; roundRect(c, -m.w/2-m.pad, -m.h/2-m.pad*0.7, m.w+m.pad*2, m.h+m.pad*1.4, m.fs*0.25); c.fill(); }
    c.textBaseline = "middle"; c.textAlign = sticker ? "center" : tx.align;
    const ax = sticker ? 0 : tx.align === "left" ? -m.w/2 : tx.align === "right" ? m.w/2 : 0;
    m.lines.forEach((line, i) => {
      const y = -m.h/2 + m.lh*(i+0.5);
      if (!sticker && tx.stroke !== "none"){
        c.save(); c.lineJoin = "round"; c.miterLimit = 2; c.lineWidth = m.fs*0.14; c.strokeStyle = tx.stroke;
        if (tx.shadow){ c.shadowColor = "rgba(0,0,0,.45)"; c.shadowBlur = m.fs*0.12; c.shadowOffsetY = m.fs*0.03; }
        c.strokeText(line, ax, y); c.restore();
      }
      c.save();
      if (tx.shadow && (sticker || tx.stroke === "none")){ c.shadowColor = "rgba(0,0,0,.45)"; c.shadowBlur = m.fs*0.12; c.shadowOffsetY = m.fs*0.035; }
      c.fillStyle = tx.color || "#000"; c.fillText(line, ax, y); c.restore();
    });
    c.restore();
  }

  // ================= Blur / pixelate / black bar areas =================
  function blurShapePath(c, tx, w, h){
    c.beginPath();
    if (tx.shape === "circle") c.ellipse(0, 0, w/2, h/2, 0, 0, Math.PI*2);
    else { const r = Math.min(w,h)*0.08; roundRect(c, -w/2, -h/2, w, h, r); }
  }
  function drawBlur(c, tx, W, H, scale){
    const w = tx.size*scale, h = w*tx.ar, cx = tx.x*W, cy = tx.y*H, a = tx.rot*Math.PI/180;
    c.save(); c.translate(cx, cy); c.rotate(a);
    if (tx.mode === "bar"){ blurShapePath(c, tx, w, h); c.fillStyle = tx.color || "#000000"; c.fill(); c.restore(); return; }
    blurShapePath(c, tx, w, h); c.rotate(-a); c.translate(-cx, -cy); c.clip();
    const k = c.canvas.width / W;                       // canvas pixels per drawing unit
    const ex = Math.abs(w/2*Math.cos(a)) + Math.abs(h/2*Math.sin(a)), ey = Math.abs(w/2*Math.sin(a)) + Math.abs(h/2*Math.cos(a));
    const x0 = Math.max(0, cx-ex), y0 = Math.max(0, cy-ey), x1 = Math.min(W, cx+ex), y1 = Math.min(H, cy+ey);
    if (x1-x0 < 2 || y1-y0 < 2){ c.restore(); return; }
    const sx = x0*k, sy = y0*k, sw = (x1-x0)*k, sh = (y1-y0)*k;
    const block = Math.max(2, (tx.strength||5) * 0.0075 * Math.min(W,H) * k);
    const tw = Math.max(1, Math.round(sw/block)), th = Math.max(1, Math.round(sh/block));
    const small = document.createElement("canvas"); small.width = tw; small.height = th;
    const sx2 = small.getContext("2d"); sx2.imageSmoothingQuality = "high"; sx2.drawImage(c.canvas, sx, sy, sw, sh, 0, 0, tw, th);
    let src = small;
    if (tx.mode === "blur"){
      const mid = document.createElement("canvas"); mid.width = Math.max(2, tw*4); mid.height = Math.max(2, th*4);
      const mx = mid.getContext("2d"); mx.imageSmoothingQuality = "high"; mx.drawImage(small, 0, 0, mid.width, mid.height); src = mid;
      c.imageSmoothingEnabled = true; c.imageSmoothingQuality = "high";
    } else c.imageSmoothingEnabled = false;
    c.drawImage(src, x0, y0, x1-x0, y1-y0);
    c.restore();
  }

  // ================= Render =================
  const WM = new Image(); WM.src = "icons/logo-192.png?v=" + VERSION;
  function paintBg(c, W, H){
    if (state.bg.startsWith("blur:")){
      const b = blurSrc(state.bg.slice(5));
      if (b){
        const s = Math.max(W/b.width, H/b.height)*1.08, w = b.width*s, h = b.height*s;
        c.save(); c.imageSmoothingQuality = "high"; c.drawImage(b, (W-w)/2, (H-h)/2, w, h);
        c.fillStyle = "rgba(0,0,0,.12)"; c.fillRect(0,0,W,H); c.restore(); return;
      }
      c.fillStyle = "#ffffff";
    } else if (state.bg.startsWith("pat:")){
      paintPattern(c, W, H, ...state.bg.slice(4).split(":")); return;
    } else if (state.bg.startsWith("linear-gradient")){
      const [,a,b] = state.bg.split(":"); const gr = c.createLinearGradient(0,0,W,H); gr.addColorStop(0,a); gr.addColorStop(1,b); c.fillStyle = gr;
    } else c.fillStyle = state.bg;
    c.fillRect(0,0,W,H);
  }
  // Corak dilukis ikut skala (sama dalam pratonton dan eksport)
  function paintPattern(c, W, H, kind, base, ink){
    const u = Math.min(W,H)/1080;
    c.save(); c.fillStyle = base; c.fillRect(0,0,W,H); c.fillStyle = ink; c.strokeStyle = ink;
    if (kind === "dots"){
      const st = 54*u, r = 9*u;
      for (let y = 0, row = 0; y < H + st; y += st, row++) for (let x = (row % 2) * st/2; x < W + st; x += st){ c.beginPath(); c.arc(x, y, r, 0, Math.PI*2); c.fill(); }
    } else if (kind === "stripes"){
      const st = 46*u; c.lineWidth = st/2.4; c.beginPath();
      for (let x = -H; x < W + H; x += st){ c.moveTo(x, 0); c.lineTo(x + H, H); } c.stroke();
    } else if (kind === "grid"){
      const st = 60*u; c.lineWidth = Math.max(1, 3*u); c.beginPath();
      for (let x = 0; x <= W; x += st){ c.moveTo(x, 0); c.lineTo(x, H); }
      for (let y = 0; y <= H; y += st){ c.moveTo(0, y); c.lineTo(W, y); } c.stroke();
    } else if (kind === "checker"){
      const st = 72*u;
      for (let y = 0, r = 0; y < H; y += st, r++) for (let x = 0, k = 0; x < W; x += st, k++) if ((r + k) % 2) c.fillRect(x, y, st, st);
    } else if (kind === "paper"){
      let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
      c.globalAlpha = .22; const n = Math.round(9000 * (W*H)/(1080*1080));
      for (let i = 0; i < n; i++){ const s2 = (0.6 + rnd()*1.8)*u; c.fillRect(rnd()*W, rnd()*H, s2, s2); }
    } else if (kind === "hearts" || kind === "stars"){
      const st = 120*u; c.textAlign = "center"; c.textBaseline = "middle";
      const sh = kind === "hearts" ? "♥" : "★"; c.font = `900 ${50*u}px Nunito, sans-serif`;
      for (let y = st/2, row = 0; y < H + st; y += st, row++) for (let x = (row % 2) ? st : st/2; x < W + st; x += st) c.fillText(sh, x, y);
    }
    c.restore();
  }
  function drawCellImage(c, cell, r, maxSide){
    const {dw, dh, s} = imgDims(cell, r), src = srcFor(cell, maxSide);
    c.translate(r.x + r.w/2 + cell.px*(dw-r.w)/2, r.y + r.h/2 + cell.py*(dh-r.h)/2);
    c.rotate(cell.rot * Math.PI/180); if (cell.flip) c.scale(-1,1);
    const w = cell.img.width*s, h = cell.img.height*s; c.drawImage(src, -w/2, -h/2, w, h);
  }
  function render(c, W, H, scale, preview, opt = {}){
    const mode = opt.mode ?? state.mode, layout = opt.layout ?? state.layout, cells = opt.cells ?? state.cells;
    const maxSide = opt.maxSide || (preview ? 1400 : 4000);
    const fwv = (opt.frameW ?? state.frameW) * scale, rad = state.rad * scale;
    const shadow = opt.shadow ?? state.shadow;
    c.clearRect(0,0,W,H); paintBg(c, W, H);
    if (mode === "free"){
      cells.forEach(cell => {
        if (!cell) return;
        const {w, h} = freeSize(cell, W);
        c.save(); c.translate(cell.fx*W, cell.fy*H); c.rotate(cell.frot*Math.PI/180);
        const sh = shadow * scale;
        c.save();
        if (sh > 0){ c.shadowColor = "rgba(0,0,0,.4)"; c.shadowBlur = sh*1.4; c.shadowOffsetY = sh*0.4; }
        roundRect(c, -w/2-fwv, -h/2-fwv, w+fwv*2, h+fwv*2, rad + fwv*0.4); c.fillStyle = fwv ? state.frameColor : "#000"; c.fill(); c.restore();
        roundRect(c, -w/2, -h/2, w, h, rad); c.clip();
        const src = srcFor(cell, maxSide);
        c.rotate(cell.rot*Math.PI/180); if (cell.flip) c.scale(-1,1);
        const rotd = cell.rot % 180 !== 0, dw = rotd ? h : w, dh = rotd ? w : h;
        c.drawImage(src, -dw/2, -dh/2, dw, dh);
        c.restore();
      });
    } else {
      const rects = cellRects(W, H, scale, layout);
      rects.forEach((r, i) => {
        const cell = cells[i];
        if (shadow > 0 && cell){
          c.save(); c.shadowColor = "rgba(0,0,0,.45)"; c.shadowBlur = shadow*scale; c.shadowOffsetY = shadow*scale*0.3;
          roundRect(c, r.x, r.y, r.w, r.h, rad); c.fillStyle = "#000"; c.fill(); c.restore();
        }
        c.save(); roundRect(c, r.x, r.y, r.w, r.h, rad); c.clip();
        if (cell) drawCellImage(c, cell, r, maxSide);
        else if (preview){
          c.fillStyle = "rgba(128,128,128,.22)"; c.fillRect(r.x, r.y, r.w, r.h);
          const cx = r.x+r.w/2, cy = r.y+r.h/2, k = Math.min(18*scale+6, r.w/5, r.h/5);
          c.strokeStyle = "rgba(128,128,128,.9)"; c.lineWidth = 2.5; c.lineCap = "round";
          c.beginPath(); c.moveTo(cx-k,cy); c.lineTo(cx+k,cy); c.moveTo(cx,cy-k); c.lineTo(cx,cy+k); c.stroke();
        }
        c.restore();
        if (fwv > 0 && cell){ c.save(); roundRect(c, r.x+fwv/2, r.y+fwv/2, r.w-fwv, r.h-fwv, Math.max(0, rad-fwv/2)); c.lineWidth = fwv; c.strokeStyle = state.frameColor; c.stroke(); c.restore(); }
        if (preview && (i === state.sel || i === state.swapFrom)){
          c.save(); roundRect(c, r.x+1, r.y+1, r.w-2, r.h-2, rad);
          c.lineWidth = 3; c.strokeStyle = i === state.swapFrom ? UI_SWAP : UI_GOLD;
          if (i === state.swapFrom) c.setLineDash([8,6]); c.stroke(); c.restore();
        }
      });
    }
    if (opt.noText) return;
    state.texts.forEach(x => { if (x.kind === "blur") drawBlur(c, x, W, H, scale); });
    state.texts.forEach(x => { if (x.kind !== "blur") drawText(c, x, W, H, scale); });
    if (opt.watermark && WM.complete && WM.naturalWidth){
      const s = Math.min(W,H)*0.11, m = Math.min(W,H)*0.025;
      c.save(); c.globalAlpha = .92; c.drawImage(WM, W-m-s, H-m-s, s, s); c.restore();
    }
    if (preview){
      if (guideX || guideY){
        c.save(); c.strokeStyle = UI_GOLD; c.lineWidth = 1; c.setLineDash([4,4]); c.beginPath();
        if (guideX){ c.moveTo(W/2,0); c.lineTo(W/2,H); } if (guideY){ c.moveTo(0,H/2); c.lineTo(W,H/2); }
        c.stroke(); c.restore();
      }
      const o = selectedObj(); if (o) drawSelection(c, o);
    }
  }

  function layoutCanvas(){
    const [,a,b] = RATIOS[state.ratio], cs = getComputedStyle(stage);
    const sw = stage.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    const sh = stage.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
    let w = sw, h = sw*b/a; if (h > sh){ h = sh; w = sh*a/b; }
    viewW = Math.max(50, Math.floor(w)); viewH = Math.max(50, Math.floor(h));
    dpr = Math.min(window.devicePixelRatio||1, 3);
    cv.style.width = viewW+"px"; cv.style.height = viewH+"px"; cv.width = viewW*dpr; cv.height = viewH*dpr;
    draw();
  }
  function draw(){
    const was = document.body.classList.contains("empty"), now = !photos().length;
    if (was !== now){ document.body.classList.toggle("empty", now); $("brand").setAttribute("aria-label", now ? t("brandAria") : t("goHome")); requestAnimationFrame(layoutCanvas); }
    ctx.setTransform(dpr,0,0,dpr,0,0);
    render(ctx, viewW, viewH, scaleFor(viewW,viewH), true);
    updateCellBar(); scheduleSave(); scheduleHistory(); scheduleGlow();
  }
  // Cahaya latar: warna kolaj dipantulkan lembut ke seluruh skrin. Slider: bahagian aktif diwarnakan (--a..--b).
  let glowTimer = 0, sliderRaf = 0;
  function scheduleGlow(){
    if (!sliderRaf) sliderRaf = requestAnimationFrame(fillSliders);
    if (!glowTimer) glowTimer = setTimeout(paintGlow, 220);
  }
  function paintGlow(){
    glowTimer = 0;
    const g = $("ambient"), on = photos().length > 0; g.classList.toggle("on", on);
    if (!on || !cv.width) return;
    try { const c = g.getContext("2d"); c.imageSmoothingQuality = "high"; c.drawImage(cv, 0, 0, g.width, g.height); } catch(e){}
  }
  function fillSliders(){
    sliderRaf = 0;
    document.querySelectorAll('input[type="range"]').forEach(i => {
      const min = +i.min, span = +i.max - min, p = (+i.value - min) / span, z = min < 0 ? -min / span : 0;
      i.style.setProperty("--a", Math.min(p, z)); i.style.setProperty("--b", Math.max(p, z));
    });
  }
  document.addEventListener("input", e => { if (e.target.type === "range") fillSliders(); });
  function popCanvas(){
    if (!cv.animate || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    cv.animate([{transform:"scale(.965)", opacity:.55}, {transform:"none", opacity:1}], {duration:320, easing:"cubic-bezier(.2,.8,.2,1)"});
  }
  for (const id of ["layouts", "ratios"]) $(id).addEventListener("click", e => { if (e.target.closest("button")) popCanvas(); });

  // ================= Selection objects (text / sticker / free photo) =================
  const HANDLE = 13;
  function selectedObj(){
    if (state.selText >= 0 && state.texts[state.selText]) return {type:"text", i:state.selText};
    if (state.mode === "free" && state.sel >= 0 && state.cells[state.sel]) return {type:"photo", i:state.sel};
    return null;
  }
  function objFrame(o){
    let cx, cy, hw, hh, a;
    if (o.type === "text" && state.texts[o.i].kind === "blur"){
      const x = state.texts[o.i], sc = scaleFor(viewW,viewH);
      hw = x.size*sc/2 + 4; hh = x.size*x.ar*sc/2 + 4; cx = x.x*viewW; cy = x.y*viewH; a = x.rot*Math.PI/180;
    } else if (o.type === "text"){
      const x = state.texts[o.i], m = tMetrics(ctx, x, scaleFor(viewW,viewH));
      hw = m.w/2 + m.pad + 6; hh = m.h/2 + m.pad*0.7 + 6; cx = x.x*viewW; cy = x.y*viewH; a = x.rot*Math.PI/180;
    } else {
      const cell = state.cells[o.i], {w, h} = freeSize(cell, viewW), f = state.frameW*scaleFor(viewW,viewH);
      hw = w/2 + f + 4; hh = h/2 + f + 4; cx = cell.fx*viewW; cy = cell.fy*viewH; a = cell.frot*Math.PI/180;
    }
    const cs = Math.cos(a), sn = Math.sin(a), pt = (lx, ly) => ({x: cx + lx*cs - ly*sn, y: cy + lx*sn + ly*cs});
    return {cx, cy, hw, hh, a, del: pt(-hw,-hh), scale: pt(hw,hh)};
  }
  function drawSelection(c, o){
    const f = objFrame(o);
    c.save(); c.translate(f.cx, f.cy); c.rotate(f.a);
    c.setLineDash([6,4]); c.lineWidth = 1.5; c.strokeStyle = "#ffffff"; c.shadowColor = "rgba(0,0,0,.6)"; c.shadowBlur = 3;
    c.strokeRect(-f.hw, -f.hh, f.hw*2, f.hh*2); c.restore();
    const dot = p => { c.save(); c.beginPath(); c.arc(p.x, p.y, HANDLE, 0, Math.PI*2); c.fillStyle = UI_GOLD; c.shadowColor="rgba(0,0,0,.4)"; c.shadowBlur=4; c.fill(); c.restore(); };
    dot(f.del);
    c.save(); c.strokeStyle = UI_INK; c.lineWidth = 2.4; c.lineCap = "round"; const k = 5;
    c.beginPath(); c.moveTo(f.del.x-k,f.del.y-k); c.lineTo(f.del.x+k,f.del.y+k); c.moveTo(f.del.x+k,f.del.y-k); c.lineTo(f.del.x-k,f.del.y+k); c.stroke(); c.restore();
    dot(f.scale);
    c.save(); c.translate(f.scale.x, f.scale.y); c.rotate(f.a + Math.PI/4);
    c.strokeStyle = UI_INK; c.lineWidth = 2.2; c.lineCap = "round"; c.lineJoin = "round";
    c.beginPath(); c.moveTo(-6,0); c.lineTo(6,0); c.moveTo(-3,-3); c.lineTo(-6,0); c.lineTo(-3,3); c.moveTo(3,-3); c.lineTo(6,0); c.lineTo(3,3); c.stroke(); c.restore();
  }
  function inFrame(p, f, extra = 4){
    const dx = p.x - f.cx, dy = p.y - f.cy, cs = Math.cos(-f.a), sn = Math.sin(-f.a);
    return Math.abs(dx*cs - dy*sn) <= f.hw + extra && Math.abs(dx*sn + dy*cs) <= f.hh + extra;
  }
  function hitObj(p){
    for (let i = state.texts.length-1; i >= 0; i--) if (inFrame(p, objFrame({type:"text", i}))) return {type:"text", i};
    if (state.mode === "free") for (let i = state.cells.length-1; i >= 0; i--) if (state.cells[i] && inFrame(p, objFrame({type:"photo", i}), 0)) return {type:"photo", i};
    return null;
  }

  // ================= Images =================
  const isHeic = f => /hei[cf]/i.test(f.type) || /\.hei[cf]$/i.test(f.name || "");
  async function loadFile(file){
    try { return await loadFileImg(file); }
    catch(e){
      // sandaran: sesetengah pelayar boleh nyahkod melalui createImageBitmap
      if (window.createImageBitmap){
        try {
          const bm = await createImageBitmap(file), MAX = 2600, k = Math.min(1, MAX/Math.max(bm.width, bm.height)), c = document.createElement("canvas");
          c.width = Math.max(1, Math.round(bm.width*k)); c.height = Math.max(1, Math.round(bm.height*k));
          c.getContext("2d").drawImage(bm, 0, 0, c.width, c.height); bm.close?.(); return c;
        } catch(e2){}
      }
      const err = new Error("read"); err.heic = isHeic(file); throw err;
    }
  }
  function loadFileImg(file){
    return new Promise((res, rej) => {
      const url = URL.createObjectURL(file), im = new Image();
      im.onload = () => {
        try {
          const MAX = 2600, k = Math.min(1, MAX/Math.max(im.width, im.height)), c = document.createElement("canvas");
          c.width = Math.max(1, Math.round(im.width*k)); c.height = Math.max(1, Math.round(im.height*k));
          c.getContext("2d").drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(url); res(c);
        } catch(e){ URL.revokeObjectURL(url); rej(e); }
      };
      im.onerror = () => { URL.revokeObjectURL(url); rej(new Error("read")); };
      im.src = url;
    });
  }
  function newCell(img, id = uid()){ IMG.set(id, img); return {id, img, zoom:1, px:0, py:0, rot:0, flip:false, f:NOF(), fx:.5, fy:.5, fw:.5, frot:0}; }
  function freeArrange(cells){
    const n = cells.length, cols = Math.ceil(Math.sqrt(n)), rows = Math.ceil(n/cols);
    cells.forEach((c, i) => {
      const col = i % cols, row = Math.floor(i/cols), jit = () => (Math.random()-.5)*0.06;
      c.fx = clamp((col+.5)/cols + jit(), .15, .85); c.fy = clamp((row+.5)/rows + jit(), .15, .85);
      c.fw = Math.min(.56, .9/cols); c.frot = Math.round((Math.random()-.5)*18);
    });
  }

  // Langkah 1: pilih gambar → Langkah 2: pilih kolaj
  $("fileMulti").addEventListener("change", e => { const files = [...e.target.files]; e.target.value = ""; loadMany(files); });
  async function loadMany(files){
    files = files.filter(f => /^image\//.test(f.type) || isHeic(f) || !f.type);
    if (!files.length || busyJob) return;
    if (files.length > MAXN){ toast(t("tooMany", {n:MAXN})); files = files.slice(0, MAXN); }
    const job = startBusy(t("loadingN", {i:1, n:files.length}));
    const pool = []; let failed = 0, heic = 0;
    for (let i = 0; i < files.length && !job.cancelled; i++){
      setBusy(t("loadingN", {i:i+1, n:files.length}));
      try { const img = await loadFile(files[i]); if (job.cancelled) dropCanvas(img); else pool.push(newCell(img)); } catch(err){ failed++; if (err.heic) heic++; }
    }
    if (job.cancelled){ pool.forEach(c => { dropCanvas(c.img); IMG.delete(c.id); }); return; }
    endBusy(job);
    if (heic) toast(t("heicFail")); else if (failed) toast(t("readFail", {n:failed}));
    if (pool.length) openPicker(pool);
  }
  async function replaceSlot(slot, f){
    try {
      const old = state.cells[slot], nc = newCell(await loadFile(f));
      if (old){ Object.assign(nc, {fx:old.fx, fy:old.fy, fw:old.fw, frot:old.frot}); if (state.bg === "blur:" + old.id) state.bg = "blur:" + nc.id; }
      state.cells[slot] = nc; state.sel = slot; buildLayouts(); draw(); return true;
    } catch(err){ toast(err.heic ? t("heicFail") : t("readFail", {n:1})); return false; }
  }
  // PC: seret & lepas gambar, atau tampal (Ctrl+V)
  const imgFiles = list => [...(list || [])].filter(f => f && (/^image\//.test(f.type) || isHeic(f)));
  const hasFiles = e => [...(e.dataTransfer?.types || [])].includes("Files");
  let dropDepth = 0;
  document.addEventListener("dragenter", e => { if (!hasFiles(e)) return; e.preventDefault(); dropDepth++; document.body.dataset.drop = t("dropHere"); document.body.classList.add("dropping"); });
  document.addEventListener("dragover", e => { if (hasFiles(e)){ e.preventDefault(); e.dataTransfer.dropEffect = "copy"; } });
  document.addEventListener("dragleave", e => { if (!hasFiles(e)) return; if (--dropDepth <= 0){ dropDepth = 0; document.body.classList.remove("dropping"); } });
  document.addEventListener("drop", e => {
    if (!hasFiles(e)) return;
    e.preventDefault(); dropDepth = 0; document.body.classList.remove("dropping");
    const files = imgFiles(e.dataTransfer.files); if (!files.length || busyJob) return;
    // satu gambar dilepas atas sel → ganti gambar sel itu
    if (files.length === 1 && photos().length && state.mode === "grid" && e.target === cv){
      const p = localPt(e), slot = hitCell(p.x, p.y);
      if (slot >= 0){ replaceSlot(slot, files[0]).then(ok => ok && toast(t("replaced"))); return; }
    }
    loadMany(files);
  });
  document.addEventListener("paste", e => {
    const tag = e.target?.tagName; if (tag === "TEXTAREA" || tag === "INPUT") return;
    const files = imgFiles([...(e.clipboardData?.items || [])].filter(i => i.kind === "file").map(i => i.getAsFile()));
    if (!files.length || busyJob) return;
    e.preventDefault();
    if (files.length === 1 && state.mode === "grid" && state.sel >= 0 && state.sel < LAYOUTS[state.layout].length){ replaceSlot(state.sel, files[0]).then(ok => ok && toast(t("replaced"))); return; }
    loadMany(files);
  });
  function openPicker(pool){
    const n = pool.length;
    pendingPool = new Set(pool.map(p => p.id));
    $("pickTitle").textContent = t("pickTitle", {p: nPhotos(n)});
    const grid = $("pickGrid"); grid.innerHTML = "";
    const [,a,b] = RATIOS[state.ratio], TW = 220, TH = Math.round(TW*b/a);
    const freeCells = pool.map(p => ({...p})); freeArrange(freeCells);
    const apply = async (mode, li) => {
      await saveNow();
      const keepRatio = state.ratio;
      Object.assign(state, DEFAULTS(), {ratio: keepRatio, texts:[], pid:uid(), sel:-1, selText:-1, swapFrom:-1});
      state.mode = mode; state.cells = pool.slice();
      if (mode === "free"){ pool.forEach((p, k) => Object.assign(p, {fx:freeCells[k].fx, fy:freeCells[k].fy, fw:freeCells[k].fw, frot:freeCells[k].frot})); state.frameW = 14; state.shadow = 10; }
      else state.layout = li;
      const q = quick; quick = null;
      const styled = applySavedStyle(!q?.tpl);
      ensureCells(); refreshAllUI(); closeSheet("picker"); draw(); popCanvas(); resetHistory();
      if (q?.tpl) addTemplate(q.tpl); else toast(styled ? t("styleApplied") : t("ready"));
      saveNow();
    };
    const addOpt = (mode, li, label, num) => {
      const btn = document.createElement("button"), c = document.createElement("canvas"); c.width = TW; c.height = TH;
      const saved = {gap:state.gap, rad:state.rad, bg:state.bg, frameColor:state.frameColor};
      Object.assign(state, {gap:12, rad:8, bg:"#ffffff", frameColor:"#ffffff"});
      render(c.getContext("2d"), TW, TH, scaleFor(TW,TH)*0.9, false, {mode, layout:li, cells: mode === "free" ? freeCells : pool, noText:true, maxSide:300, frameW: mode === "free" ? 14 : 0, shadow: mode === "free" ? 10 : 0});
      Object.assign(state, saved);
      btn.appendChild(c);
      if (label){ const s = document.createElement("span"); s.textContent = label; btn.appendChild(s); }
      else btn.setAttribute("aria-label", t("layoutN", {n:num}));
      btn.onclick = () => apply(mode, li);
      grid.appendChild(btn);
    };
    let k = 0;
    LAYOUTS.forEach((L, i) => { if (L.length === n) addOpt("grid", i, "", ++k); });
    addOpt("free", 0, t("freestyle"));
    openSheet("picker");
  }
  $("pickCancel").onclick = () => closeSheet("picker");

  let pendingSlot = -1;
  $("fileOne").addEventListener("change", async e => {
    const f = e.target.files[0]; e.target.value = "";
    if (!f || pendingSlot < 0) return;
    await replaceSlot(pendingSlot, f);
  });
  $("addBtn").onclick = () => $("fileMulti").click();
  // ================= Laman utama (Home) =================
  let quick = null;   // mula pantas: {tpl} dipasang selepas kolaj dipilih
  $("startBtn").onclick = () => { quick = null; $("fileMulti").click(); };
  $("qStory").onclick = () => { quick = null; state.ratio = RATIOS.findIndex(r => r[0] === "9:16"); buildRatios(); toast(t("qStoryHint")); $("fileMulti").click(); };
  $("qBA").onclick = () => { quick = {tpl:"beforeAfter"}; toast(t("pick2")); $("fileMulti").click(); };
  $("qGreet").onclick = () => {
    const list = $("qGreetList"), open = list.hidden;
    list.hidden = !open; $("qGreet").setAttribute("aria-expanded", open);
    if (!open) return;
    const names = t("tpls");
    list.innerHTML = ["raya","cny","deepavali","merdeka","birthday","wedding","grad","family"].map(k => { const d = TEMPLATES.find(x => x[0] === k);
      return `<button type="button" class="tpl" data-k="${k}"><span aria-hidden="true">${d[1]}</span>${esc(names[k]?.[0] || k)}</button>`; }).join("");
    list.querySelectorAll(".tpl").forEach(b => b.onclick = () => { quick = {tpl:b.dataset.k}; toast(t("qGreetHint")); $("fileMulti").click(); });
  };
  $("homeAll").onclick = () => openGallery();
  $("styleReset").onclick = () => { forgetStyle(); state.ratio = 0; buildRatios(); toast(t("styleCleared")); };
  async function openFromHome(id){
    if (busyJob) return;
    const job = startBusy(t("loadingN", {i:1, n:1}));
    let ok = false; try { ok = await openProject(id); } catch(e){}
    endBusy(job); if (ok) toast(t("opened")); else { toast(t("openFail")); renderHome(); }
  }
  async function renderHome(){
    if (photos().length) return;
    $("homeStyle").hidden = !savedStyle;
    const idx = await getIndex(), first = idx[0];
    $("homeContWrap").hidden = !first;
    if (first){
      armDelete($("homeContDel"), first.id);
      $("homeContImg").src = first.thumb || "icons/logo-192.png?v=" + VERSION;
      const d = new Date(first.savedAt);
      $("homeContMeta").textContent = t("homeMeta", {p: nPhotos(first.n || 0), d: d.toLocaleDateString(locale(), {day:"numeric", month:"short"}) + " " + d.toLocaleTimeString(locale(), {hour:"2-digit", minute:"2-digit"})});
      $("homeCont").onclick = () => openFromHome(first.id);
    }
    const rest = idx.slice(1, 9);
    $("homeRecentSec").hidden = !rest.length;
    $("homeRecent").innerHTML = rest.map((e, k) => `<div class="htw"><button type="button" class="hthumb" data-id="${esc(e.id)}" aria-label="${esc(t("collageN", {n:k+2}))}"><img alt="" src="${e.thumb || "icons/logo-192.png?v=" + VERSION}"></button><button type="button" class="hdel sm" data-id="${esc(e.id)}" aria-label="${esc(t("delCollage"))}">✕</button></div>`).join("");
    $("homeRecent").querySelectorAll(".hthumb").forEach(b => b.onclick = () => openFromHome(b.dataset.id));
    $("homeRecent").querySelectorAll(".hdel").forEach(b => armDelete(b, b.dataset.id));
  }
  // Padam kolaj dari laman utama: ketik ✕ → "Padam?" → ketik sekali lagi dalam 2.5 s
  function armDelete(btn, id){
    btn.textContent = "✕"; delete btn.dataset.arm;
    btn.onclick = async ev => {
      ev.stopPropagation();
      if (!btn.dataset.arm){ btn.dataset.arm = "1"; btn.textContent = t("delQ"); clearTimeout(btn._t); btn._t = setTimeout(() => { delete btn.dataset.arm; btn.textContent = "✕"; }, 2500); return; }
      clearTimeout(btn._t);
      try {
        await kvDel("proj:" + id); await kvSet("index", (await getIndex()).filter(x => x.id !== id));
        if ((await kvGet("lastPid")) === id) await kvDel("lastPid");
      } catch(e){}
      toast(t("deleted")); updateGalLabel(); renderHome(); setTimeout(cleanupImages, 300);
    };
  }
  async function goHome(){
    await saveNow();
    try { await kvDel("lastPid"); } catch(e){}
    clearToStart();
  }
  function pickFor(slot){ pendingSlot = slot; $("fileOne").click(); }

  // ================= Interaction =================
  const pointers = new Map();
  let drag = null;
  const localPt = e => { const b = cv.getBoundingClientRect(); return {x:e.clientX-b.left, y:e.clientY-b.top}; };
  function hitCell(x, y){ return cellRects(viewW, viewH, scaleFor(viewW,viewH)).findIndex(r => x>=r.x && x<=r.x+r.w && y>=r.y && y<=r.y+r.h); }
  const snapRot = r => { const n = Math.round(r/90)*90; return Math.abs(r-n) < 5 ? n : r; };
  const objPos = o => o.type === "text" ? state.texts[o.i] : state.cells[o.i];
  const getSize = o => o.type === "text" ? state.texts[o.i].size : state.cells[o.i].fw;
  const getRot = o => o.type === "text" ? state.texts[o.i].rot : state.cells[o.i].frot;
  function setSizeRot(o, size, rot){
    if (o.type === "text"){ const x = state.texts[o.i]; x.size = clamp(size, 14, 900); x.rot = snapRot(rot); $("tSize").value = x.size; }
    else { const c = state.cells[o.i]; c.fw = clamp(size, .08, 1.6); c.frot = snapRot(rot); }
  }

  cv.addEventListener("pointerdown", e => {
    try { cv.setPointerCapture(e.pointerId); } catch(err){}
    const p = localPt(e); pointers.set(e.pointerId, p);
    if (pointers.size === 1){
      const so = selectedObj();
      if (so){
        const f = objFrame(so), R = HANDLE + 10;
        if (Math.hypot(p.x-f.del.x, p.y-f.del.y) <= R){ deleteObj(so); drag = {kind:"none"}; return; }
        if (Math.hypot(p.x-f.scale.x, p.y-f.scale.y) <= R){
          drag = {kind:"scale", o:so, cx:f.cx, cy:f.cy, d0:Math.hypot(p.x-f.cx,p.y-f.cy), a0:Math.atan2(p.y-f.cy,p.x-f.cx), size0:getSize(so), rot0:getRot(so)};
          return;
        }
      }
      let o = hitObj(p);
      if (o){
        let wasSel;
        if (o.type === "text"){ wasSel = o.i === state.selText; selectText(o.i); }
        else { wasSel = o.i === state.sel && state.selText < 0; o = selectFree(o.i); }
        const obj = objPos(o);
        drag = {kind:"move", o, sx:p.x, sy:p.y, x0: o.type === "text" ? obj.x : obj.fx, y0: o.type === "text" ? obj.y : obj.fy, moved:false, wasSel};
        return;
      }
      if (state.mode === "free"){ drag = {kind:"bgtap", moved:false, sx:p.x, sy:p.y}; return; }
      const slot = hitCell(p.x, p.y), cell = state.cells[slot];
      drag = {kind:"cell", slot, sx:p.x, sy:p.y, px:cell?.px||0, py:cell?.py||0, moved:false};
      // tekan lama (~0.45 s) pada gambar → seret ke sel lain untuk tukar tempat
      if (cell){ const dd = drag; dd.lp = setTimeout(() => {
        if (drag !== dd || dd.moved || pointers.size !== 1) return;
        drag = {kind:"swapdrag", from:slot, over:slot}; state.swapFrom = slot; state.sel = -1;
        try { navigator.vibrate?.(15); } catch(e){}
        toast(t("dragToSwap")); draw();
      }, 450); }
    } else if (pointers.size === 2 && drag){
      clearTimeout(drag.lp);
      const [a,b] = [...pointers.values()];
      const d = Math.hypot(a.x-b.x, a.y-b.y), ang = Math.atan2(b.y-a.y, b.x-a.x);
      const o = drag.o || selectedObj();
      if ((drag.kind === "move" || drag.kind === "scale") && o){
        drag = {kind:"pinch", o, d0:d, a0:ang, size0:getSize(o), rot0:getRot(o), moved:true};
      } else if (drag.kind === "cell" && state.cells[drag.slot]){
        drag.pinch = d; drag.zoom = state.cells[drag.slot].zoom; drag.moved = true;
      }
    }
  });
  cv.addEventListener("pointermove", e => {
    if (!pointers.has(e.pointerId) || !drag) return;
    const p = localPt(e); pointers.set(e.pointerId, p);
    if (drag.kind === "move"){
      const dx = p.x-drag.sx, dy = p.y-drag.sy;
      if (Math.abs(dx)+Math.abs(dy) > 4) drag.moved = true;
      if (!drag.moved) return;
      const lo = drag.o.type === "text" ? 0 : -.1, hi = drag.o.type === "text" ? 1 : 1.1;
      let nx = clamp(drag.x0 + dx/viewW, lo, hi), ny = clamp(drag.y0 + dy/viewH, lo, hi);
      guideX = Math.abs(nx-.5)*viewW < 6; guideY = Math.abs(ny-.5)*viewH < 6;
      if (guideX) nx = .5; if (guideY) ny = .5;
      const obj = objPos(drag.o);
      if (drag.o.type === "text"){ obj.x = nx; obj.y = ny; } else { obj.fx = nx; obj.fy = ny; }
      draw(); return;
    }
    if (drag.kind === "scale"){
      const d = Math.hypot(p.x-drag.cx, p.y-drag.cy), a = Math.atan2(p.y-drag.cy, p.x-drag.cx);
      setSizeRot(drag.o, drag.size0 * d/Math.max(drag.d0,1), drag.rot0 + (a-drag.a0)*180/Math.PI); draw(); return;
    }
    if (drag.kind === "pinch" && pointers.size >= 2){
      const [a,b] = [...pointers.values()];
      setSizeRot(drag.o, drag.size0 * Math.hypot(a.x-b.x,a.y-b.y)/Math.max(drag.d0,1), drag.rot0 + (Math.atan2(b.y-a.y,b.x-a.x)-drag.a0)*180/Math.PI);
      draw(); return;
    }
    if (drag.kind === "bgtap"){ if (Math.abs(p.x-drag.sx)+Math.abs(p.y-drag.sy) > 4) drag.moved = true; return; }
    if (drag.kind === "swapdrag"){ const o = hitCell(p.x, p.y); if (o !== drag.over){ drag.over = o; state.sel = o >= 0 && o !== drag.from ? o : -1; draw(); } return; }
    if (drag.kind !== "cell") return;
    const cell = state.cells[drag.slot]; if (!cell) return;
    const r = cellRects(viewW, viewH, scaleFor(viewW,viewH))[drag.slot];
    if (pointers.size >= 2 && drag.pinch){
      const [a,b] = [...pointers.values()];
      cell.zoom = clamp(drag.zoom * Math.hypot(a.x-b.x,a.y-b.y)/drag.pinch, 1, 4); draw(); return;
    }
    const dx = p.x-drag.sx, dy = p.y-drag.sy;
    if (Math.abs(dx)+Math.abs(dy) > 6){ drag.moved = true; clearTimeout(drag.lp); }
    if (!drag.moved) return;
    const {dw, dh} = imgDims(cell, r), ox = (dw - r.w)/2, oy = (dh - r.h)/2;
    cell.px = ox > 0.5 ? clamp(drag.px + dx/ox, -1, 1) : 0;
    cell.py = oy > 0.5 ? clamp(drag.py + dy/oy, -1, 1) : 0;
    state.sel = drag.slot; draw();
  });
  function endPointer(e){
    pointers.delete(e.pointerId);
    if (pointers.size === 0 && drag){
      clearTimeout(drag.lp);
      if (drag.kind === "swapdrag"){
        const a = drag.from, b = drag.over;
        if (b >= 0 && b !== a){ const x = state.cells[b]; state.cells[b] = state.cells[a]; state.cells[a] = x; state.sel = b; toast(t("swapped")); }
        else state.sel = a;
        state.swapFrom = -1;
      }
      if (drag.kind === "move" && !drag.moved && drag.wasSel && drag.o.type === "text" && isTextKind(state.texts[drag.o.i])){ showTab("text", true); setTimeout(() => $("tInput").focus(), 0); }
      if (drag.kind === "cell" && !drag.moved) onTap(drag.slot);
      if (drag.kind === "bgtap" && !drag.moved){ deselectAll(); }
      guideX = guideY = false; drag = null; draw();
    } else if (drag?.kind === "cell") drag.pinch = null;
    else if (drag?.kind === "pinch" && pointers.size === 1){ drag = {kind:"none"}; }
  }
  cv.addEventListener("pointerup", endPointer);
  cv.addEventListener("pointercancel", endPointer);
  cv.addEventListener("wheel", e => {
    e.preventDefault();
    const p = localPt(e), k = e.deltaY < 0 ? 1.06 : 1/1.06;
    let o = hitObj(p);
    if (o){
      if (o.type === "text") selectText(o.i); else o = selectFree(o.i);
      setSizeRot(o, getSize(o)*k, getRot(o)); draw(); return;
    }
    if (state.mode === "free") return;
    const slot = hitCell(p.x,p.y), cell = state.cells[slot]; if (!cell) return;
    cell.zoom = clamp(cell.zoom*k, 1, 4); state.sel = slot; draw();
  }, {passive:false});

  function selectFree(i){
    if (state.selText >= 0) deselectText(true);
    const [c] = state.cells.splice(i, 1); state.cells.push(c);     // bring to front
    state.sel = state.cells.length - 1; draw(); syncFilter();
    return {type:"photo", i:state.sel};
  }
  function deselectAll(){ if (state.selText >= 0) deselectText(true); state.sel = -1; state.swapFrom = -1; draw(); }
  function onTap(slot){
    if (state.selText >= 0){ deselectText(); return; }
    if (slot < 0){ state.sel = -1; state.swapFrom = -1; draw(); return; }
    if (state.swapFrom >= 0){
      if (slot !== state.swapFrom){ const x = state.cells[slot]; state.cells[slot] = state.cells[state.swapFrom]; state.cells[state.swapFrom] = x; toast(t("swapped")); }
      state.sel = slot; state.swapFrom = -1; draw(); return;
    }
    if (!state.cells[slot]){ pickFor(slot); return; }
    state.sel = state.sel === slot ? -1 : slot; draw(); syncFilter();
  }
  function deleteObj(o){ if (o.type === "text") deleteText(); else removePhoto(o.i); }
  function removePhoto(i){
    const removed = state.cells[i];
    const list = state.mode === "free" ? state.cells.filter((c, k) => c && k !== i) : state.cells.slice(0, LAYOUTS[state.layout].length).filter((c, k) => c && k !== i);
    state.sel = -1; state.swapFrom = -1;
    if (removed && state.bg === "blur:" + removed.id) state.bg = "#ffffff";
    if (!list.length){ state.cells = []; refreshAllUI(); draw(); return; }
    if (state.mode === "grid") state.layout = LAYOUTS.findIndex(L => L.length === list.length);
    state.cells = list; refreshAllUI(); draw(); toast(t("leftN", {p: nPhotos(list.length)}));
  }

  // ================= Cell bar =================
  function updateCellBar(){
    const cell = state.cells[state.sel], show = !!cell && state.selText < 0;
    $("cellbar").classList.toggle("show", show);
    $("cSwap").hidden = state.mode === "free"; $("zoomWrap").hidden = state.mode === "free";
    if (cell) $("cZoom").value = cell.zoom;
  }
  $("cZoom").oninput = e => { const c = state.cells[state.sel]; if (c){ c.zoom = +e.target.value; draw(); } };
  $("cReplace").onclick = () => pickFor(state.sel);
  $("cDel").onclick = () => removePhoto(state.sel);
  $("cRotate").onclick = () => { const c = state.cells[state.sel]; if (c){ c.rot = (c.rot+90)%360; c.px=c.py=0; draw(); } };
  $("cFlip").onclick = () => { const c = state.cells[state.sel]; if (c){ c.flip = !c.flip; draw(); } };
  $("cSwap").onclick = () => { state.swapFrom = state.sel; toast(t("tapSwap")); draw(); };
  $("cFilter").onclick = () => { fScope = "one"; showTab("filter", true); };

  // ================= Text / sticker editing =================
  function newText(){
    const last = state.texts.filter(isTextKind).pop();
    return {kind:"text", text:t("defaultText"), x:.5, y: last ? clamp(last.y + .12, .1, .9) : .5, size:96, rot:0,
      font:"Nunito", color:"#ffffff", stroke:"none", label:"none", shadow:true, align:"center"};
  }
  function addText(){ state.texts.push(newText()); selectText(state.texts.length-1); showTab("text", true); const ta = $("tInput"); ta.focus(); ta.select(); }
  function addSticker(emo){
    state.texts.push({kind:"sticker", text:emo, x:clamp(.5 + (Math.random()-.5)*.24, .1, .9), y:clamp(.5 + (Math.random()-.5)*.24, .1, .9), size:170, rot:0, font:"emoji", color:"#000", stroke:"none", label:"none", shadow:false, align:"center"});
    selectText(state.texts.length-1);
  }
  function buildTemplates(){
    const names = t("tpls");
    $("tplList").innerHTML = TEMPLATES.map(([k, ic]) => `<button class="tpl" data-k="${k}"><span aria-hidden="true">${ic}</span>${esc(names[k]?.[0] || k)}</button>`).join("");
    $("tplList").querySelectorAll(".tpl").forEach(b => b.onclick = () => addTemplate(b.dataset.k));
  }
  function addTemplate(k){
    const def = TEMPLATES.find(d => d[0] === k); if (!def) return;
    const [, , style, stk] = def, txt = t("tpls")[k]?.[1] ?? "";
    const base = {kind:"text", x:.5, y:.15, size:96, rot:0, font:"Nunito", color:"#ffffff", stroke:"none", label:"none", shadow:true, align:"center"};
    const fonts = new Set();
    if (Array.isArray(txt)){ txt.forEach((s, i) => { state.texts.push({...base, ...style, text:s, x: i ? .75 : .25, y:.1}); fonts.add(style.font); }); }
    else { state.texts.push({...base, ...style, text:txt}); fonts.add(style.font); }
    const ti = state.texts.length - 1;
    stk.forEach(([e, x, y]) => state.texts.push({kind:"sticker", text:e, x, y, size:150, rot:0, font:"emoji", color:"#000", stroke:"none", label:"none", shadow:false, align:"center"}));
    fonts.forEach(f => document.fonts?.load(`${fontWeight(f)} 40px "${f}"`).then(draw).catch(()=>{}));
    selectText(ti); toast(t("tplAdded"));
  }
  function selectText(i){
    state.selText = i; state.sel = -1; state.swapFrom = -1;
    const want = kindTab(state.texts[i]);
    if (!$("p-"+want).classList.contains("active")) showTab(want, true);
    syncTextEditor(); syncSticker(); syncBlur(); draw();
  }
  function deselectText(silent){
    const x = state.texts[state.selText];
    if (isTextKind(x) && !x.text.trim()) state.texts.splice(state.selText, 1);
    state.selText = -1; $("tInput").blur(); syncTextEditor(); syncSticker(); syncBlur(); if (!silent) draw();
  }
  function deleteText(){ if (state.selText < 0) return; state.texts.splice(state.selText, 1); state.selText = -1; syncTextEditor(); syncSticker(); syncBlur(); draw(); }
  const esc = s => String(s).replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
  const swatch = (c, sel) => c === "none"
    ? `<button class="sw none ${sel?'sel':''}" data-c="none" aria-label="${esc(t("none"))}" aria-pressed="${!!sel}"></button>`
    : `<button class="sw ${sel?'sel':''}" data-c="${c}" style="background:${c}" aria-label="${esc(t("colourN", {v:c}))}" aria-pressed="${!!sel}"></button>`;
  function colourRow(id, list, get, set, withNone){
    const cur = get(), all = (withNone ? ["none"] : []).concat(list), custom = all.includes(cur) ? "" : cur;
    $(id).innerHTML = all.map(c => swatch(c, cur === c)).join("") +
      `<label class="sw swpick ${custom?'sel':''}" title="${esc(t("customColour"))}"><input type="color" aria-label="${esc(t("customColour"))}" value="${custom || '#fcc00e'}"></label>`;
    $(id).querySelectorAll("button.sw").forEach(b => b.onclick = () => { set(b.dataset.c); colourRow(id, list, get, set, withNone); draw(); });
    const inp = $(id).querySelector("input"); inp.oninput = e => { set(e.target.value); draw(); }; inp.onchange = () => colourRow(id, list, get, set, withNone);
  }
  function syncTextEditor(){
    const x = state.texts[state.selText], isText = isTextKind(x);
    $("tEmpty").hidden = !!isText; $("tEdit").hidden = !isText;
    if (!isText) return;
    if (document.activeElement !== $("tInput")) $("tInput").value = x.text;
    $("fontList").innerHTML = FONTS.map(([f,w]) => `<button class="fchip ${x.font===f?'sel':''}" data-f="${f}" aria-label="${f}" aria-pressed="${x.font===f}" style="font-family:'${f}';font-weight:${w}">Aa</button>`).join("");
    $("fontList").querySelectorAll(".fchip").forEach(b => b.onclick = () => {
      x.font = b.dataset.f; syncTextEditor(); draw();
      document.fonts?.load(`${fontWeight(x.font)} 40px "${x.font}"`).then(draw).catch(()=>{});
    });
    colourRow("colText", TCOLORS, () => x.color, v => x.color = v, false);
    colourRow("colStroke", TCOLORS, () => x.stroke, v => x.stroke = v, true);
    colourRow("colLabel", TCOLORS, () => x.label, v => x.label = v, true);
    $("alignSeg").querySelectorAll("button").forEach(b => { const on = b.dataset.a === x.align; b.classList.toggle("sel", on); b.setAttribute("aria-pressed", on); });
    $("tShadow").classList.toggle("sel", x.shadow); $("tShadow").setAttribute("aria-pressed", !!x.shadow); $("tSize").value = x.size;
  }
  $("tInput").addEventListener("input", e => { const x = state.texts[state.selText]; if (x){ x.text = e.target.value; draw(); } });
  $("tAdd").onclick = addText; $("tAdd2").onclick = addText;
  $("tDone").onclick = () => deselectText();
  $("tDel").onclick = deleteText;
  $("tShadow").onclick = () => { const x = state.texts[state.selText]; if (x){ x.shadow = !x.shadow; syncTextEditor(); draw(); } };
  $("tSize").oninput = e => { const x = state.texts[state.selText]; if (x){ x.size = +e.target.value; draw(); } };
  $("alignSeg").querySelectorAll("button").forEach(b => b.onclick = () => { const x = state.texts[state.selText]; if (x){ x.align = b.dataset.a; syncTextEditor(); draw(); } });
  $("subtabs").querySelectorAll("button").forEach(b => b.onclick = () => {
    $("subtabs").querySelectorAll("button").forEach(x => { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", x === b); });
    document.querySelectorAll("#tEdit .sub").forEach(s => s.classList.toggle("on", s.id === "s-"+b.dataset.s));
  });
  // stickers
  let stkCat = "love";
  function buildStickers(){
    const names = t("stickerCats");
    $("stkTabs").innerHTML = Object.keys(STICKERS).map(k => `<button data-k="${k}" class="${k===stkCat?'on':''}" aria-pressed="${k===stkCat}">${esc(names[k] || k)}</button>`).join("");
    $("stkTabs").querySelectorAll("button").forEach(b => b.onclick = () => { stkCat = b.dataset.k; buildStickers(); });
    $("stkList").innerHTML = STICKERS[stkCat].map(e => `<button class="emo">${e}</button>`).join("");
    $("stkList").querySelectorAll(".emo").forEach(b => b.onclick = () => addSticker(b.textContent));
  }
  function syncSticker(){
    const x = state.texts[state.selText], on = x && x.kind === "sticker";
    $("stkSel").hidden = !on; if (on) $("sShadow").classList.toggle("sel", x.shadow);
  }
  $("sDel").onclick = deleteText;
  $("sShadow").onclick = () => { const x = state.texts[state.selText]; if (x){ x.shadow = !x.shadow; syncSticker(); draw(); } };
  $("sDup").onclick = () => { const x = state.texts[state.selText]; if (x){ state.texts.push({...x, x:clamp(x.x+.06,0,1), y:clamp(x.y+.06,0,1)}); selectText(state.texts.length-1); } };

  // blur boxes
  function addBlur(mode){
    state.texts.push({kind:"blur", mode, shape:"rect", text:"", x:clamp(.5 + (Math.random()-.5)*.1, .1, .9), y:clamp(.5 + (Math.random()-.5)*.1, .1, .9), size:320, ar:.6, rot:0, strength:5, color:"#000000"});
    selectText(state.texts.length-1);
  }
  function syncBlur(){
    const x = state.texts[state.selText], on = x && x.kind === "blur";
    $("bEdit").hidden = !on; $("bHint").hidden = on;
    if (!on) return;
    $("bMode").querySelectorAll("button").forEach(b => { const s = b.dataset.v === x.mode; b.classList.toggle("sel", s); b.setAttribute("aria-pressed", s); });
    $("bShape").querySelectorAll("button").forEach(b => { const s = b.dataset.v === x.shape; b.classList.toggle("sel", s); b.setAttribute("aria-pressed", s); });
    $("bStr").value = x.strength; $("bStrO").textContent = x.strength; $("bAr").value = x.ar; $("bStrRow").hidden = x.mode === "bar";
  }
  const selBlur = () => { const x = state.texts[state.selText]; return x && x.kind === "blur" ? x : null; };
  $("bAdd").querySelectorAll("button").forEach(b => b.onclick = () => addBlur(b.dataset.m));
  $("bMode").querySelectorAll("button").forEach(b => b.onclick = () => { const x = selBlur(); if (x){ x.mode = b.dataset.v; syncBlur(); draw(); } });
  $("bShape").querySelectorAll("button").forEach(b => b.onclick = () => { const x = selBlur(); if (x){ x.shape = b.dataset.v; syncBlur(); draw(); } });
  $("bStr").oninput = e => { const x = selBlur(); if (x){ x.strength = +e.target.value; $("bStrO").textContent = x.strength; draw(); } };
  $("bAr").oninput = e => { const x = selBlur(); if (x){ x.ar = +e.target.value; draw(); } };
  $("bDel").onclick = deleteText;
  $("bDone").onclick = () => deselectText();
  $("bDup").onclick = () => { const x = selBlur(); if (x){ state.texts.push({...x, x:clamp(x.x+.08,0,1), y:clamp(x.y+.08,0,1)}); selectText(state.texts.length-1); } };

  // ================= Filter panel =================
  let fScope = "all";
  const filterTargets = () => { const sel = state.cells[state.sel]; return fScope === "one" && sel ? [sel] : photos(); };
  function syncFilter(){
    if (!$("p-filter").classList.contains("active")) return;
    if (fScope === "one" && !state.cells[state.sel]) fScope = "all";
    $("fScope").querySelectorAll("button").forEach(b => { const on = b.dataset.s === fScope; b.classList.toggle("sel", on); b.setAttribute("aria-pressed", on); });
    const tg = filterTargets(), first = tg[0];
    $("presetList").innerHTML = "";
    if (!first) return;
    const f = first.f || NOF(), src = thumbSrc(first), names = t("presets");
    Object.keys(PRESETS).forEach(k => {
      const b = document.createElement("button"); b.className = "fp" + (f.preset === k ? " sel" : ""); b.setAttribute("aria-pressed", f.preset === k);
      const c = document.createElement("canvas"), S = 116; c.width = S; c.height = S; c.setAttribute("aria-hidden", "true");
      const tmp = processed(src, {...NOF(), preset:k}, 140), s = Math.max(S/tmp.width, S/tmp.height);
      c.getContext("2d").drawImage(tmp, (S - tmp.width*s)/2, (S - tmp.height*s)/2, tmp.width*s, tmp.height*s); dropCanvas(tmp);
      b.appendChild(c); b.appendChild(document.createTextNode(names[k] || k));
      b.onclick = () => { filterTargets().forEach(cell => { cell.f = {...(cell.f||NOF()), preset:k}; }); syncFilter(); draw(); };
      $("presetList").appendChild(b);
    });
    [["fBright","bright"],["fContrast","contrast"],["fSat","sat"],["fWarm","warmth"]].forEach(([id,k]) => { $(id).value = f[k]; $(id+"O").textContent = f[k]; });
  }
  let fRaf = 0;
  [["fBright","bright"],["fContrast","contrast"],["fSat","sat"],["fWarm","warmth"]].forEach(([id,k]) => {
    $(id).oninput = e => {
      const v = +e.target.value; $(id+"O").textContent = v;
      filterTargets().forEach(cell => { cell.f = {...(cell.f||NOF()), [k]:v}; });
      cancelAnimationFrame(fRaf); fRaf = requestAnimationFrame(draw);
    };
  });
  $("fScope").querySelectorAll("button").forEach(b => b.onclick = () => {
    if (b.dataset.s === "one" && !state.cells[state.sel]){ toast(t("tapPhotoFirst")); return; }
    fScope = b.dataset.s; syncFilter();
  });
  $("fReset").onclick = () => { filterTargets().forEach(c => c.f = NOF()); syncFilter(); draw(); };

  // ================= Panels =================
  function layoutIcon(L){
    const g = 4, s = 100;
    return `<svg viewBox="0 0 100 100" aria-hidden="true">` + L.map(([x,y,w,h]) => `<rect x="${x*s+g/2}" y="${y*s+g/2}" width="${w*s-g}" height="${h*s-g}" rx="4" style="fill:var(--icon)"/>`).join("") + `</svg>`;
  }
  function buildLayouts(){
    const n = photos().length;
    const list = LAYOUTS.map((L,i) => [L,i]).filter(([L]) => !n || L.length === n);
    const freeOn = state.mode === "free";
    const freeBtn = `<button class="lay free ${freeOn?'sel':''}" data-free="1" aria-pressed="${freeOn}"><svg viewBox="0 0 40 40" aria-hidden="true"><rect x="4" y="8" width="18" height="14" rx="2" style="fill:var(--icon)" transform="rotate(-10 13 15)"/><rect x="17" y="17" width="19" height="15" rx="2" style="fill:var(--icon2)" transform="rotate(8 26 24)"/></svg>${esc(t("free"))}</button>`;
    $("layouts").innerHTML = freeBtn + list.map(([L,i], k) => { const on = state.mode==='grid' && i===state.layout;
      return `<button class="lay ${on?'sel':''}" data-i="${i}" aria-pressed="${on}" aria-label="${esc(t("layoutN", {n:k+1}))}">${layoutIcon(L)}</button>`; }).join("");
    $("layouts").querySelectorAll(".lay").forEach(b => b.onclick = () => {
      const ph = photos(); state.sel = -1; state.swapFrom = -1;
      if (b.dataset.free){ if (state.mode !== "free"){ state.mode = "free"; state.cells = ph; freeArrange(state.cells); if (!state.frameW) state.frameW = 14; if (!state.shadow) state.shadow = 10; } }
      else { state.mode = "grid"; state.layout = +b.dataset.i; state.cells = ph; ensureCells(); }
      refreshAllUI(); draw();
    });
  }
  function buildRatios(){
    $("ratios").innerHTML = RATIOS.map(([n,a,b],i) => { const k = 26/Math.max(a,b);
      return `<button class="ratio ${i===state.ratio?'sel':''}" data-i="${i}" aria-pressed="${i===state.ratio}"><i aria-hidden="true" style="width:${a*k}px;height:${b*k}px"></i>${n}</button>`; }).join("");
    $("ratios").querySelectorAll(".ratio").forEach(b => b.onclick = () => { state.ratio = +b.dataset.i; buildRatios(); layoutCanvas(); });
  }
  function buildSwatches(){
    const sw = COLORS.map(c => {
      const grad = c.startsWith("linear-gradient"), css = grad ? `linear-gradient(135deg,${c.split(":")[1]},${c.split(":")[2]})` : c;
      const label = t("colourN", {v: grad ? c.split(":").slice(1).join(" → ") : c});
      return `<button class="sw ${c===state.bg?'sel':''}" data-c="${c}" style="background:${css}" aria-label="${esc(label)}" aria-pressed="${c===state.bg}"></button>`;
    }).join("");
    $("swatches").innerHTML = sw + `<label class="sw swpick" title="${esc(t("customColour"))}"><input type="color" id="customBg" aria-label="${esc(t("customColour"))}"></label>`;
    $("swatches").querySelectorAll("button.sw").forEach(b => b.onclick = () => { state.bg = b.dataset.c; buildSwatches(); draw(); });
    $("customBg").oninput = e => { state.bg = e.target.value; draw(); };
    $("patList").innerHTML = "";
    PATTERNS.forEach((pt, k) => {
      const v = "pat:" + pt.join(":"), b = document.createElement("button"); b.className = "sw pat" + (state.bg === v ? " sel" : "");
      b.setAttribute("aria-label", t("patternN", {n:k+1})); b.setAttribute("aria-pressed", state.bg === v);
      if (!buildSwatches.pc) buildSwatches.pc = {};
      if (!buildSwatches.pc[v]){ const pc = document.createElement("canvas"); pc.width = pc.height = 96; paintPattern(pc.getContext("2d"), 96, 96, ...pt); try { buildSwatches.pc[v] = pc.toDataURL(); } catch(e){} }
      b.style.backgroundImage = `url(${buildSwatches.pc[v]})`;
      b.onclick = () => { state.bg = v; buildSwatches(); draw(); };
      $("patList").appendChild(b);
    });
    const ph = photos();
    $("blurList").innerHTML = ph.length ? "" : `<span class="note">${esc(t("addPhotosFirst"))}</span>`;
    ph.forEach((cell, k) => {
      const b = document.createElement("button"); b.className = "sw" + (state.bg === "blur:"+cell.id ? " sel" : "");
      b.setAttribute("aria-label", t("blurBgN", {n:k+1})); b.setAttribute("aria-pressed", state.bg === "blur:"+cell.id);
      const bs = blurSrc(cell.id); try { b.style.backgroundImage = `url(${bs.toDataURL("image/jpeg", .6)})`; } catch(e){}
      b.onclick = () => { state.bg = "blur:" + cell.id; buildSwatches(); draw(); };
      $("blurList").appendChild(b);
    });
  }
  function buildFrameSw(){ colourRow("frameSw", FRAME_COLORS, () => state.frameColor, v => { state.frameColor = v; if (!state.frameW){ state.frameW = 8; syncSliders(); } }, false); }
  const SLIDERS = [["gap","gapO"],["rad","radO"],["shadow","shadowO"],["frameW","frameWO"]];
  function syncSliders(){ SLIDERS.forEach(([id,o]) => { $(id).value = state[id]; $(o).textContent = state[id]; }); $("gapRow").hidden = state.mode === "free"; }
  SLIDERS.forEach(([id,o]) => { $(id).oninput = e => { state[id] = +e.target.value; $(o).textContent = e.target.value; draw(); }; });
  function refreshAllUI(){ buildLayouts(); buildRatios(); buildSwatches(); buildFrameSw(); syncSliders(); syncTextEditor(); syncSticker(); syncBlur(); syncFilter(); }

  function showTab(name, keepSel){
    $("tabs").querySelectorAll("button").forEach(x => { const on = x.dataset.t === name; x.classList.toggle("active", on); x.setAttribute("aria-pressed", on); });
    document.querySelectorAll(".pane").forEach(p => p.classList.toggle("active", p.id === "p-"+name));
    if (!keepSel && state.selText >= 0){
      const x = state.texts[state.selText], kind = kindTab(x);
      if (name !== kind) deselectText();
    }
    if (name === "text"){ syncTextEditor(); buildTemplates(); }
    if (name === "sticker"){ buildStickers(); syncSticker(); }
    if (name === "blur") syncBlur();
    if (name === "bg") buildSwatches();
    if (name === "border") syncSliders();
    if (name === "filter"){ if (!keepSel) fScope = state.cells[state.sel] ? "one" : "all"; syncFilter(); }
    requestAnimationFrame(layoutCanvas);
  }
  $("tabs").querySelectorAll("button").forEach(b => b.onclick = () => {
    showTab(b.dataset.t); fillSliders();
  });

  // ================= Undo / Redo =================
  let hist = [], hidx = -1, histTimer = 0, applying = false;
  function snapshot(){
    return JSON.stringify({
      mode: state.mode, layout: state.layout, layoutKey: JSON.stringify(LAYOUTS[state.layout]), ratio: state.ratio, gap: state.gap, rad: state.rad,
      shadow: state.shadow, bg: state.bg, frameW: state.frameW, frameColor: state.frameColor,
      cells: (state.mode === "free" ? state.cells : state.cells.slice(0, LAYOUTS[state.layout].length))
        .map(c => c ? {id:c.id, zoom:c.zoom, px:c.px, py:c.py, rot:c.rot, flip:c.flip, f:c.f, fx:c.fx, fy:c.fy, fw:c.fw, frot:c.frot} : null),
      texts: state.texts.filter(x => !isTextKind(x) || x.text.trim()),
    });
  }
  function applySnapshot(json){
    const o = JSON.parse(json);
    let li = LAYOUTS.findIndex(L => JSON.stringify(L) === o.layoutKey); if (li < 0) li = o.layout ?? 0;
    const cells = (o.cells || []).map(m => m && IMG.get(m.id) ? Object.assign(newCell(IMG.get(m.id), m.id), m, {f: m.f || NOF()}) : null);
    Object.assign(state, DEFAULTS(), {mode: o.mode || "grid", layout: li, ratio: o.ratio ?? 0, gap: o.gap ?? 12, rad: o.rad ?? 8, shadow: o.shadow ?? 0,
      bg: o.bg || "#ffffff", frameW: o.frameW ?? 0, frameColor: o.frameColor || "#ffffff", cells, texts: (o.texts || []).map(x => ({kind:"text", ...x})),
      sel:-1, selText:-1, swapFrom:-1});
    ensureCells();
  }
  // ================= Gaya kekal: teks, latar, bingkai, nisbah & penapis dipakai semula untuk kolaj baharu =================
  const styleTexts = arr => (arr || []).filter(x => x && x.kind !== "blur" && (!isTextKind(x) || String(x.text || "").trim()));
  function commonFilter(cells){
    const fs = (cells || []).filter(Boolean).map(c => JSON.stringify(c.f || NOF()));
    return fs.length && fs.every(v => v === fs[0]) ? JSON.parse(fs[0]) : NOF();
  }
  function styleSig(o){
    return JSON.stringify([o.ratio, String(o.bg).startsWith("blur:") ? "" : o.bg, o.gap, o.rad, o.shadow, o.frameW, o.frameColor, styleTexts(o.texts), commonFilter(o.cells)]);
  }
  function rememberStyle(){
    if (!photos().length) return;
    const s = Object.assign({}, savedStyle || {});
    s.ratio = state.ratio;
    if (!String(state.bg).startsWith("blur:")) s.bg = state.bg;
    s.texts = JSON.parse(JSON.stringify(styleTexts(state.texts)));
    s.f = commonFilter(photos());
    s[state.mode === "free" ? "free" : "grid"] = {gap:state.gap, rad:state.rad, shadow:state.shadow, frameW:state.frameW, frameColor:state.frameColor};
    s.at = Date.now();
    savedStyle = s; LS.set(STYLE_KEY, JSON.stringify(s));
    if ($("homeStyle")) $("homeStyle").hidden = false;
  }
  function applySavedStyle(withTexts){
    const s = savedStyle; if (!s) return false;
    if (typeof s.bg === "string" && s.bg) state.bg = s.bg;
    const m = s[state.mode === "free" ? "free" : "grid"];
    if (m) for (const k of ["gap","rad","shadow","frameW","frameColor"]) if (m[k] !== undefined) state[k] = m[k];
    if (withTexts) state.texts = JSON.parse(JSON.stringify(styleTexts(s.texts)));
    if (s.f) state.cells.forEach(c => { if (c) c.f = Object.assign(NOF(), s.f); });
    return true;
  }
  function applySavedRatio(){ if (savedStyle && Number.isInteger(savedStyle.ratio) && RATIOS[savedStyle.ratio]) state.ratio = savedStyle.ratio; }
  function forgetStyle(){ savedStyle = null; LS.set(STYLE_KEY, "null"); if ($("homeStyle")) $("homeStyle").hidden = true; }
  function scheduleHistory(){ if (applying) return; clearTimeout(histTimer); histTimer = setTimeout(commitHistory, 450); }
  function commitHistory(){
    if (pointers.size){ scheduleHistory(); return; }
    if (!photos().length) return;
    const s = snapshot(); if (hist[hidx] === s) return;
    let styleChanged = true; try { if (hist[hidx]) styleChanged = styleSig(JSON.parse(hist[hidx])) !== styleSig(JSON.parse(s)); } catch(e){}
    if (styleChanged) rememberStyle();
    hist = hist.slice(0, hidx+1); hist.push(s);
    if (hist.length > 60){ hist.shift(); setTimeout(pruneCaches, 0); }
    hidx = hist.length-1; updUndo();
  }
  function resetHistory(){ clearTimeout(histTimer); hist = photos().length ? [snapshot()] : []; hidx = hist.length-1; updUndo(); setTimeout(pruneCaches, 0); }
  function updUndo(){ $("undoBtn").disabled = hidx <= 0 && !pendingChange(); $("redoBtn").disabled = hidx >= hist.length-1; }
  const pendingChange = () => hist.length && photos().length && hist[hidx] !== snapshot();
  function goHistory(d){
    clearTimeout(histTimer);
    if (d < 0 && pendingChange()){ hist = hist.slice(0, hidx+1); hist.push(snapshot()); hidx = hist.length-1; }
    const ni = hidx + d; if (ni < 0 || ni >= hist.length) return;
    hidx = ni; applying = true; applySnapshot(hist[hidx]); refreshAllUI(); layoutCanvas(); applying = false; updUndo(); scheduleSave(); rememberStyle();
  }
  $("undoBtn").onclick = () => goHistory(-1);
  $("redoBtn").onclick = () => goHistory(1);

  // ================= Storan: Kolaj Saya (IndexedDB, dalam peranti) =================
  const DB_NAME = "snap-sempoi", STORE = "kv";
  let dbP = null, saveTimer = 0, booting = true, saving = Promise.resolve(), storageOK = true, storageWarned = false;
  function db(){
    if (!dbP) dbP = new Promise((res, rej) => {
      try { const r = indexedDB.open(DB_NAME, 1); r.onupgradeneeded = () => r.result.createObjectStore(STORE); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); }
      catch(e){ rej(e); }
    }).catch(e => { storageOK = false; throw e; });
    return dbP;
  }
  const idb = (mode, fn) => db().then(d => new Promise((res, rej) => { const tx = d.transaction(STORE, mode), out = fn(tx.objectStore(STORE)); tx.oncomplete = () => res(out && out.result); tx.onerror = () => rej(tx.error); tx.onabort = () => rej(tx.error); }));
  const kvGet = k => idb("readonly", st => st.get(k)), kvSet = (k, v) => idb("readwrite", st => st.put(v, k));
  const kvDel = k => idb("readwrite", st => st.delete(k)), kvKeys = () => idb("readonly", st => st.getAllKeys());
  const toBlob = (c, q = .9) => new Promise(r => c.toBlob(r, "image/jpeg", q));
  async function getIndex(){ try { return (await kvGet("index")) || []; } catch(e){ return []; } }

  function scheduleSave(){ if (booting || applying) return; clearTimeout(saveTimer); saveTimer = setTimeout(saveNow, 800); }
  function saveNow(){ clearTimeout(saveTimer); saving = saving.then(doSave, doSave); return saving; }
  async function doSave(){
    if (!photos().length) return;
    try {
      if (!state.pid) state.pid = uid();
      const pid = state.pid, ph = photos();
      for (const c of ph){ if (!savedImgs.has(c.id)){ await kvSet("img:" + c.id, await toBlob(c.img)); savedImgs.add(c.id); } }
      const proj = JSON.parse(snapshot()); proj.id = pid; proj.savedAt = Date.now();
      await kvSet("proj:" + pid, proj);
      const [,a,b] = RATIOS[state.ratio], TW = 240, TH = Math.round(TW*b/a), tc = document.createElement("canvas"); tc.width = TW; tc.height = TH;
      render(tc.getContext("2d"), TW, TH, scaleFor(TW,TH), false, {maxSide:300});
      const thumb = tc.toDataURL("image/jpeg", .7); dropCanvas(tc);
      const old = await getIndex(), prev = old.find(e => e.id === pid);
      const idx = [{id: pid, created: prev?.created || Date.now(), savedAt: Date.now(), thumb, n: ph.length}, ...old.filter(e => e.id !== pid)];
      await kvSet("index", idx); await kvSet("lastPid", pid);
    } catch(e){
      // storan tidak tersedia / penuh — app masih berfungsi, tetapi beritahu pengguna sekali
      if (!storageWarned && !booting){ storageWarned = true; toast(t("noStorage")); }
    }
  }
  async function cleanupImages(){
    try {
      const idx = await getIndex(), keep = new Set(photos().map(c => "img:" + c.id));
      for (const e of idx){ const p = await kvGet("proj:" + e.id); (p?.cells || []).forEach(c => c && keep.add("img:" + c.id)); }
      for (const k of (await kvKeys()) || []) if (String(k).startsWith("img:") && !keep.has(k)){ await kvDel(k); savedImgs.delete(String(k).slice(4)); }
    } catch(e){}
  }
  async function openProject(pid){
    const p = await kvGet("proj:" + pid); if (!p) return false;
    for (const m of p.cells || []){
      if (!m || IMG.has(m.id)) continue;
      const blob = await kvGet("img:" + m.id); if (!blob) continue;
      IMG.set(m.id, await loadFile(blob)); savedImgs.add(m.id);
    }
    applying = true; applySnapshot(JSON.stringify(p)); state.pid = pid; applying = false;
    if (!photos().length) return false;
    refreshAllUI(); layoutCanvas(); resetHistory(); kvSet("lastPid", pid).catch(()=>{});
    return true;
  }
  async function migrateV14(){
    try {
      const old = await kvGet("project"); if (!old) return;
      const idx = await getIndex();
      if (!idx.length && old.cells && old.cells.some(Boolean)){
        const pid = uid(); old.id = pid; old.mode = "grid";
        await kvSet("proj:" + pid, old);
        await kvSet("index", [{id:pid, created:old.savedAt||Date.now(), savedAt:old.savedAt||Date.now(), thumb:"", n:old.cells.filter(Boolean).length}]);
        await kvSet("lastPid", pid);
      }
      await kvDel("project");
    } catch(e){}
  }
  function clearToStart(){ Object.assign(state, DEFAULTS(), {cells:[], texts:[], pid:null, sel:-1, selText:-1, swapFrom:-1}); applySavedRatio(); refreshAllUI(); resetHistory(); draw(); renderHome(); }
  async function openGallery(){
    await saveNow();
    const idx = await getIndex(), g = $("galGrid"); g.innerHTML = "";
    if (!storageOK) g.innerHTML = `<p class="note" style="grid-column:1/-1">${esc(t("noStorage"))}</p>`;
    else if (!idx.length) g.innerHTML = `<p class="note" style="grid-column:1/-1">${esc(t("noCollages"))}</p>`;
    idx.forEach(e => {
      const cur = e.id === state.pid, card = document.createElement("div"); card.className = "gcard" + (cur ? " cur" : "");
      card.tabIndex = 0; card.setAttribute("role", "button");
      const d = new Date(e.savedAt);
      card.innerHTML = `<img alt="" src="${e.thumb || 'icons/logo-192.png'}"><b>${esc(nPhotos(e.n || 0))}${cur ? esc(t("openNow")) : ""}</b><small>${d.toLocaleDateString(locale())} ${d.toLocaleTimeString(locale(), {hour:"2-digit", minute:"2-digit"})}</small><button class="gdel" aria-label="${esc(t("delCollage"))}">✕</button>`;
      const open = async () => {
        closeSheet("gallery");
        if (e.id !== state.pid){ if (await openProject(e.id)) toast(t("opened")); else toast(t("openFail")); }
      };
      card.onclick = ev => { if (!ev.target.closest(".gdel")) open(); };
      card.onkeydown = ev => { if ((ev.key === "Enter" || ev.key === " ") && ev.target === card){ ev.preventDefault(); open(); } };
      const del = card.querySelector(".gdel");
      del.onclick = async () => {
        if (!del.dataset.arm){ del.dataset.arm = "1"; del.textContent = t("delQ"); setTimeout(() => { delete del.dataset.arm; del.textContent = "✕"; }, 2500); return; }
        await kvDel("proj:" + e.id); await kvSet("index", (await getIndex()).filter(x => x.id !== e.id));
        if (e.id === state.pid){ await kvDel("lastPid"); clearToStart(); }
        card.remove(); cleanupImages(); updateGalLabel(); toast(t("deleted"));
      };
      g.appendChild(card);
    });
    openSheet("gallery");
  }
  $("galBtn").onclick = openGallery;
  $("galClose").onclick = () => closeSheet("gallery");
  $("galNew").onclick = async () => { await saveNow(); closeSheet("gallery"); clearToStart(); $("fileMulti").click(); };
  let galCount = 0;
  async function updateGalLabel(){ galCount = (await getIndex()).length; $("galLabel").textContent = galCount ? t("myCollagesN", {n:galCount}) : t("myCollages"); }

  // ================= Sheets (dialog: Esc untuk tutup, fokus dikembalikan) =================
  let lastFocus = null;
  function openSheet(id){
    lastFocus = document.activeElement;
    $(id).classList.add("show");
    setTimeout(() => $(id).querySelector(".sheet button, .sheet input, .sheet [tabindex]")?.focus({preventScroll:true}), 60);
  }
  function closeSheet(id){
    if (!$(id).classList.contains("show")) return;
    $(id).classList.remove("show");
    if (id === "gallery") updateGalLabel();
    if (id === "picker"){ pendingPool = null; $("pickGrid").innerHTML = ""; setTimeout(pruneCaches, 0); }
    try { lastFocus?.focus?.({preventScroll:true}); } catch(e){}
  }
  document.querySelectorAll(".sheetwrap").forEach(w => w.addEventListener("click", e => { if (e.target === w) closeSheet(w.id); }));

  // ================= Simpan / eksport =================
  function syncSaveSheet(){
    $("fmtSeg").querySelectorAll("button").forEach(b => { const on = b.dataset.f === settings.fmt; b.classList.toggle("sel", on); b.setAttribute("aria-pressed", on); });
    $("storyBtn").hidden = RATIOS[state.ratio][0] === "9:16";
    $("qSeg").querySelectorAll("button").forEach(b => { const on = +b.dataset.q === settings.q; b.classList.toggle("sel", on); b.setAttribute("aria-pressed", on); }); $("wmToggle").checked = !!settings.wm; }
  $("qSeg").querySelectorAll("button").forEach(b => b.onclick = () => { settings.q = +b.dataset.q; saveSettings(); syncSaveSheet(); });
  $("fmtSeg").querySelectorAll("button").forEach(b => b.onclick = () => { settings.fmt = b.dataset.f; saveSettings(); syncSaveSheet(); });
  $("storyBtn").onclick = () => { state.ratio = RATIOS.findIndex(r => r[0] === "9:16"); closeSheet("saveSheet"); buildRatios(); layoutCanvas(); toast(t("storySet")); };
  $("wmToggle").onchange = e => { settings.wm = e.target.checked; saveSettings(); };
  $("saveBtn").onclick = () => { if (!photos().length){ toast(t("addPhotosFirst")); return; } syncSaveSheet(); openSheet("saveSheet"); };
  $("saveCancel").onclick = () => closeSheet("saveSheet");
  function exportBlob(L){
    const [,a,b] = RATIOS[state.ratio];
    const W = a>=b ? L : Math.round(L*a/b), H = a>=b ? Math.round(L*b/a) : L;
    const c = document.createElement("canvas"); c.width = W; c.height = H;
    try {
      const x = c.getContext("2d"); if (!x) throw new Error("canvas");
      render(x, W, H, scaleFor(viewW,viewH)*(W/viewW), false, {maxSide: Math.max(2600, L), watermark: settings.wm});
    } catch(e){ dropCanvas(c); return Promise.resolve(null); }
    const type = settings.fmt === "png" ? "image/png" : "image/jpeg";
    return new Promise(res => { try { c.toBlob(bl => { dropCanvas(c); res(bl); }, type, 0.93); } catch(e){ dropCanvas(c); res(null); } });
  }
  window.__exportBlob = exportBlob;   // ujian
  $("doSave").onclick = async () => {
    closeSheet("saveSheet");
    const tx = state.texts[state.selText]; if (isTextKind(tx) && !tx.text.trim()) deleteText();
    const job = startBusy(t("preparing"));
    await new Promise(r => setTimeout(r, 60));
    let blob = null, used = settings.q;
    // laluan sandaran: jika peranti gagal membina gambar besar, cuba saiz lebih kecil
    for (const q of [3840, 2160, 1080].filter(q => q <= settings.q)){
      if (job.cancelled) break;
      used = q; blob = await exportBlob(q); if (blob) break;
    }
    dropExportCache();
    if (job.cancelled) return;
    endBusy(job);
    if (!blob){ toast(t("exportFail")); return; }
    if (used !== settings.q) toast(t("tooLarge", {q: used}));
    window.__lastExport = blob;
    const ext = blob.type === "image/png" ? "png" : "jpg";
    const name = `snap-sempoi-${new Date().toISOString().slice(0,19).replace(/[:T]/g,"-")}.${ext}`;
    try {
      const file = new File([blob], name, {type: blob.type || "image/jpeg"});
      if (navigator.canShare && navigator.canShare({files:[file]})){ await navigator.share({files:[file], title:"Snap Sempoi"}); return; }
    } catch(err){ if (err?.name === "AbortError") return; }
    const old = $("outImg").src; if (old.startsWith("blob:")) URL.revokeObjectURL(old);
    $("outImg").src = URL.createObjectURL(blob); $("modal").classList.add("show");
    setTimeout(() => $("closeModal").focus({preventScroll:true}), 30);
  };
  $("closeModal").onclick = () => { $("modal").classList.remove("show"); const s = $("outImg").src; if (s.startsWith("blob:")) URL.revokeObjectURL(s); $("outImg").removeAttribute("src"); };

  // ================= Bahasa, footer, versi & kemas kini =================
  function applyI18n(){
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(e => { e.textContent = t(e.dataset.i18n); });
    document.querySelectorAll("[data-i18n-html]").forEach(e => { e.innerHTML = t(e.dataset.i18nHtml); });
    document.querySelectorAll("[data-i18n-aria]").forEach(e => { e.setAttribute("aria-label", t(e.dataset.i18nAria)); });
    document.querySelectorAll("[data-i18n-ph]").forEach(e => { e.placeholder = t(e.dataset.i18nPh); });
    document.querySelectorAll("[data-i18n-alt]").forEach(e => { e.alt = t(e.dataset.i18nAlt); });
    $("footVer").textContent = t("footVer", {v:VERSION, d:fmtDate(BUILD_DATE)});
    $("footCopy").textContent = t("footCopy", {y:BUILD_DATE.slice(0,4)});
    $("galLabel").textContent = galCount ? t("myCollagesN", {n:galCount}) : t("myCollages");
    $("brand").setAttribute("aria-label", photos().length ? t("goHome") : t("brandAria"));
    renderHome();
    if (!$("updbar").hidden && checkUpdate.v) $("updMsg").textContent = t("newVersion", {v:checkUpdate.v});
  }
  $("langBtn").onclick = () => {
    lang = lang === "ms" ? "en" : "ms"; LS.set("snap-lang2", lang);
    applyI18n(); refreshAllUI(); buildStickers(); buildTemplates();
  };
  // Logo: dalam editor → kembali ke laman utama (kolaj disimpan dahulu); di laman utama → versi & semak kemas kini
  $("brand").onclick = () => {
    if (photos().length){ goHome(); return; }
    toast(t("brandToast", {v:VERSION, d:fmtDate(BUILD_DATE)})); checkUpdate(true);
  };
  async function checkUpdate(manual){
    try {
      const r = await fetch("version.json?t=" + Date.now(), {cache:"no-store"}); if (!r.ok) return;
      const v = (await r.json()).version;
      if (v && v !== VERSION){
        checkUpdate.v = v;
        $("updMsg").textContent = t("newVersion", {v}); $("updbar").hidden = false;
        $("updBtn").onclick = async () => {
          await saveNow();
          try { const reg = await navigator.serviceWorker?.getRegistration(); await reg?.update(); } catch(e){}
          location.replace(location.pathname + "?v=" + encodeURIComponent(v) + "-" + Date.now());
        };
      } else if (manual) setTimeout(() => toast(t("latest", {v:VERSION})), 1900);
    } catch(e){}
  }

  // ================= Panduan pasang (iPhone: Kongsi ➜ Tambah ke Skrin Utama; Android/PC: butang Pasang) =================
  const isIOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const isStandalone = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
  let deferredPrompt = null;
  function syncInstall(){
    const show = !isStandalone() && LS.get("snap-install-closed", "") !== "1";
    $("iosTip").hidden = !(show && isIOS);
    $("installBox").hidden = !(show && !isIOS && deferredPrompt);
  }
  window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); deferredPrompt = e; syncInstall(); });
  window.addEventListener("appinstalled", () => { deferredPrompt = null; LS.set("snap-install-closed", "1"); syncInstall(); });
  $("installBtn").onclick = async () => {
    if (!deferredPrompt) return;
    const p = deferredPrompt; deferredPrompt = null;
    try { p.prompt(); await p.userChoice; } catch(e){}
    syncInstall();
  };
  document.querySelectorAll("[data-close-install]").forEach(b => b.onclick = () => { LS.set("snap-install-closed", "1"); syncInstall(); });

  // ================= Papan kekunci =================
  document.addEventListener("keydown", e => {
    if (e.key === "Escape"){
      if (busyJob) return;
      if ($("modal").classList.contains("show")){ $("closeModal").click(); return; }
      const open = [...document.querySelectorAll(".sheetwrap.show")].pop();
      if (open){ e.preventDefault(); closeSheet(open.id); return; }
      if (state.selText >= 0){ deselectText(); return; }
      if (state.sel >= 0 || state.swapFrom >= 0){ state.sel = -1; state.swapFrom = -1; draw(); }
      return;
    }
    const tag = e.target.tagName, typing = tag === "TEXTAREA" || (tag === "INPUT" && !/^(range|checkbox|color|file)$/.test(e.target.type));
    if (typing || busyJob || document.querySelector(".sheetwrap.show") || $("modal").classList.contains("show")) return;
    const mod = e.ctrlKey || e.metaKey, key = e.key.toLowerCase();
    if (mod && key === "z"){ e.preventDefault(); goHistory(e.shiftKey ? 1 : -1); return; }
    if (mod && key === "y"){ e.preventDefault(); goHistory(1); return; }
    if (e.key === "Delete" || e.key === "Backspace"){
      const o = selectedObj();
      if (o){ e.preventDefault(); deleteObj(o); }
      else if (state.cells[state.sel]){ e.preventDefault(); removePhoto(state.sel); }
    }
  });

  // iOS: halang zum halaman; muat semula saiz selepas putar / papan kekunci; simpan bila keluar
  ["gesturestart","gesturechange","gestureend"].forEach(n => document.addEventListener(n, e => e.preventDefault(), {passive:false}));
  window.addEventListener("orientationchange", () => setTimeout(layoutCanvas, 250));
  window.visualViewport?.addEventListener("resize", () => layoutCanvas());

  // ================= iPhone Duo / telefon lipat =================
  // Viewport Segments API: 2 segmen = separuh lipat. Kiri/kanan (buku) → .fold-h; atas/bawah (laptop) → .fold-v.
  // Lipat/buka (skrin luar ⇄ skrin dalam) hanya ubah saiz tetingkap: kolaj kekal, kanvas disusun semula.
  let foldOverride = null;
  function applyFold(){
    const b = document.body, segs = foldOverride || window.viewport?.segments || null;
    let cls = "";
    if (segs && segs.length === 2){
      const R = r => ({x: r.x ?? r.left, y: r.y ?? r.top, w: r.width, h: r.height});
      const [a, c] = [R(segs[0]), R(segs[1])].sort((p, q) => (p.y - q.y) || (p.x - q.x));
      if (Math.abs(a.y - c.y) < 2 && c.x > a.x){ cls = "fold-h"; b.style.setProperty("--fa", a.w + "px"); b.style.setProperty("--fg", Math.max(0, c.x - (a.x + a.w)) + "px"); }
      else if (c.y > a.y){ cls = "fold-v"; b.style.setProperty("--fa", a.h + "px"); b.style.setProperty("--fg", Math.max(0, c.y - (a.y + a.h)) + "px"); b.style.setProperty("--headh", document.querySelector("header").offsetHeight + "px"); }
    }
    const had = b.classList.contains("fold-h") ? "fold-h" : b.classList.contains("fold-v") ? "fold-v" : "";
    if (had !== cls){ b.classList.remove("fold-h", "fold-v"); if (cls) b.classList.add(cls); }
    requestAnimationFrame(layoutCanvas);
  }
  window.addEventListener("resize", applyFold);
  ["(horizontal-viewport-segments: 2)", "(vertical-viewport-segments: 2)", "(device-posture: folded)"].forEach(q => { try { matchMedia(q).addEventListener?.("change", applyFold); } catch(e){} });
  try { navigator.devicePosture?.addEventListener?.("change", applyFold); } catch(e){}
  try { screen.orientation?.addEventListener?.("change", () => setTimeout(applyFold, 120)); } catch(e){}
  window.__snapFold = rects => { foldOverride = rects; applyFold(); return document.body.className; };   // ujian
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") saveNow(); else checkUpdate(false); });
  window.addEventListener("pagehide", () => saveNow());
  try { navigator.storage?.persist?.(); } catch(e){}

  // Service worker (guna tanpa internet + kemas kini terus)
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")){
    window.addEventListener("load", () => navigator.serviceWorker.register("sw.js", {updateViaCache:"none"}).catch(() => {}));
  }

  // ================= Mula =================
  applyI18n(); refreshAllUI(); buildStickers(); syncInstall(); applyFold();
  new ResizeObserver(layoutCanvas).observe(stage);
  layoutCanvas();
  (async () => {
    await migrateV14();
    // Buka laman utama. Kecuali: suntingan terakhir < 15 minit lalu (Safari iPhone kerap memuat semula app bila beralih app) → sambung terus
    try {
      const last = await kvGet("lastPid"), e = last && (await getIndex()).find(x => x.id === last);
      if (e && Date.now() - (e.savedAt || 0) < 15*60*1000 && await openProject(last)) toast(t("restored"));
    } catch(e){}
    renderHome();
    booting = false; resetHistory(); updateGalLabel(); setTimeout(cleanupImages, 4000);
  })();
  checkUpdate(false);
  if (document.fonts){ FONTS.forEach(([f,w]) => document.fonts.load(`${w} 40px "${f}"`).catch(()=>{})); document.fonts.ready.then(draw); }
  setTimeout(() => { const sp = $("splash"); if (sp){ sp.classList.add("hide"); setTimeout(() => sp.remove(), 400); } }, 900);
  // test hooks
  window.__snap = state;
  window.__snapHandle = () => { const o = selectedObj(); if (!o) return null; const f = objFrame(o); return {scale:f.scale, del:f.del, cx:f.cx, cy:f.cy}; };
  window.__snapHist = () => ({n: hist.length, i: hidx});
  window.__snapMem = () => ({img: IMG.size, thumb: THUMB.size, blur: BLUR.size, fcache: FCACHE.size});
})();
