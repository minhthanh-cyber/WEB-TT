import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const ROOT = process.cwd();
const GALLERY_ROOT = path.join(ROOT, "assets", "gallery");
const OUT_FILE = path.join(ROOT, "data", "gallery-manifest.json");
const IMG_EXT = new Set([".webp", ".jpg", ".jpeg", ".png", ".avif"]);

const COLOR_RULES = [
  { rx: /(?:^|[-_])(bang[-_]?thanh|glacier)(?:[-_.]|$)/i, name: "Băng thanh", hex: "#b8cde0" },
  { rx: /(?:^|[-_])titan[-_]?sa[-_]?mac(?:[-_.]|$)/i, name: "Titan Sa Mạc", hex: "#c2a288" },
  { rx: /(?:^|[-_])titan[-_]?tu[-_]?nhien(?:[-_.]|$)/i, name: "Titan Tự Nhiên", hex: "#9e988f" },
  { rx: /(?:^|[-_])titan[-_]?trang(?:[-_.]|$)/i, name: "Titan Trắng", hex: "#e8e6e1" },
  { rx: /(?:^|[-_])titan[-_]?den(?:[-_.]|$)/i, name: "Titan Đen", hex: "#2b2b2d" },
  { rx: /(?:^|[-_])(den|black)(?:[-_.]|$)/i, name: "Đen", hex: "#1f2022" },
  { rx: /(?:^|[-_])(do|red)(?:[-_.]|$)/i, name: "Đỏ", hex: "#7c1f2c" },
  { rx: /(?:^|[-_])(bac|silver)(?:[-_.]|$)/i, name: "Bạc", hex: "#d8dade" },
  { rx: /(?:^|[-_])(trang|white)(?:[-_.]|$)/i, name: "Trắng", hex: "#f5f5f7" },
  { rx: /(?:^|[-_])(vang|gold)(?:[-_.]|$)/i, name: "Vàng", hex: "#dfc28c" },
  { rx: /(?:^|[-_])xanh[-_]?la(?:[-_.]|$)/i, name: "Xanh lá", hex: "#3c8c64" },
  { rx: /(?:^|[-_])(xanh|blue)(?:[-_.]|$)/i, name: "Xanh dương", hex: "#4f86c6" },
  { rx: /(?:^|[-_])(tim|purple|violet)(?:[-_.]|$)/i, name: "Tím", hex: "#8b78b8" },
  { rx: /(?:^|[-_])(hong|pink)(?:[-_.]|$)/i, name: "Hồng", hex: "#f2a7be" },
  { rx: /(?:^|[-_])(cam|orange)(?:[-_.]|$)/i, name: "Cam", hex: "#e86a2c" }
];

const COLOR_ORDER = ["Đỏ", "Băng thanh", "Bạc", "Đen", "Trắng", "Vàng", "Xanh dương", "Xanh lá", "Tím", "Hồng", "Cam"];

function detectColor(base) {
  for (const c of COLOR_RULES) {
    if (c.rx.test(base)) return { name: c.name, hex: c.hex };
  }
  if (/^iphone-18-pro-max-thumb/i.test(base)) return { name: "Đỏ", hex: "#7c1f2c" };
  if (/^thumb-650x650$/i.test(base)) return { name: "Bạc", hex: "#d8dade" };
  return null;
}

function getFeatureSlot(base) {
  if (/^iphone-18-pro-den-2-/i.test(base)) return 10;
  if (/^iphone-18-pro-(?:den-3|glacier-4)-/i.test(base)) return 11;
  if (/^iphone-18-pro-(?:den-4|glacier-5)-/i.test(base)) return 12;
  if (/^iphone-18-pro-(?:den-5|silver-5)-/i.test(base)) return 13;
  if (/^iphone-18-pro-(?:den-6|glacier-7)-/i.test(base)) return 14;
  if (/^iphone-18-pro-black-7-/i.test(base)) return 15;
  if (/^iphone-18-pro-glacier-9-/i.test(base)) return 16;
  if (/^iphone-18-pro-den-9-/i.test(base)) return 17;
  const m = base.match(/(?:^|[-_])(\d{1,2})[-_]/);
  return m ? Number(m[1]) : 99;
}

function isSharedIp18Folder(name) {
  return /iphone-18-pro/i.test(name) && /(?:series|chung|shared|pro-max|and)/i.test(name);
}

function processSharedIp18(folderName, dirPath, manifest) {
  const files = fs.readdirSync(dirPath, { withFileTypes: true })
    .filter((f) => f.isFile() && IMG_EXT.has(path.extname(f.name).toLowerCase()))
    .map((f) => {
      const full = path.join(dirPath, f.name);
      const buf = fs.readFileSync(full);
      return {
        file: f.name,
        base: path.parse(f.name).name.toLowerCase(),
        relUrl: `./assets/gallery/${folderName}/${f.name}`,
        hash: crypto.createHash("sha1").update(buf).digest("hex")
      };
    })
    .filter((x) => !/200x200/i.test(x.base) && !/^iphone-18-256gb-/i.test(x.base));

  const proColors = [];
  const proMaxColors = [];
  const featureBySlot = new Map();
  const seenHashes = new Set();

  for (const item of files) {
    const b = item.base;
    const isProMaxHero = /(?:promax|pro-max).*thumb/i.test(b) || /^thumb-650x650$/i.test(b);
    const isProHero = /^iphone-18-pro-.*thumb/i.test(b) && !/(?:promax|pro-max)/i.test(b);

    if (isProMaxHero) {
      const col = detectColor(b);
      if (col && !proMaxColors.some((c) => c.name === col.name)) {
        proMaxColors.push({ name: col.name, hex: col.hex, image: item.relUrl });
      }
      continue;
    }
    if (isProHero) {
      const col = detectColor(b);
      if (col && !proColors.some((c) => c.name === col.name)) {
        proColors.push({ name: col.name, hex: col.hex, image: item.relUrl });
      }
      continue;
    }

    if (seenHashes.has(item.hash)) continue;
    const slot = getFeatureSlot(b);
    const existing = featureBySlot.get(slot);
    if (!existing || (/-den-/i.test(b) && !/-den-/i.test(existing.base))) {
      seenHashes.add(item.hash);
      featureBySlot.set(slot, item);
    }
  }

  // Fallback tam neu iPhone 18 Pro Max chua co anh Bang thanh rieng
  if (!proMaxColors.some((c) => c.name === "Băng thanh")) {
    const proBangThanh = proColors.find((c) => c.name === "Băng thanh");
    if (proBangThanh) {
      proMaxColors.push({
        name: proBangThanh.name,
        hex: proBangThanh.hex,
        image: proBangThanh.image,
        fallback: true
      });
    }
  }

  const sortColors = (arr) => arr.sort((a, b) => {
    const ia = COLOR_ORDER.indexOf(a.name);
    const ib = COLOR_ORDER.indexOf(b.name);
    return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
  });
  sortColors(proColors);
  sortColors(proMaxColors);

  const sharedFeatures = Array.from(featureBySlot.entries())
    .sort((a, b) => a[0] - b[0])
    .map((entry) => entry[1].relUrl);

  const uniq = (list) => Array.from(new Set(list));

  if (proColors.length || sharedFeatures.length) {
    manifest["iphone-18-pro"] = {
      images: uniq([...proColors.map((c) => c.image), ...sharedFeatures]),
      colors: proColors
    };
  }
  if (proMaxColors.length || sharedFeatures.length) {
    manifest["iphone-18-pro-max"] = {
      images: uniq([...proMaxColors.map((c) => c.image), ...sharedFeatures]),
      colors: proMaxColors
    };
  }
}

export function buildManifest() {
  const manifest = {};
  if (!fs.existsSync(GALLERY_ROOT)) return manifest;

  const dirs = fs.readdirSync(GALLERY_ROOT, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort();

  for (const folder of dirs) {
    const dirPath = path.join(GALLERY_ROOT, folder);
    if (isSharedIp18Folder(folder)) {
      processSharedIp18(folder, dirPath, manifest);
      continue;
    }

    const files = fs.readdirSync(dirPath, { withFileTypes: true })
      .filter((f) => f.isFile() && IMG_EXT.has(path.extname(f.name).toLowerCase()))
      .map((f) => f.name)
      .filter((n) => !/200x200/i.test(n))
      .sort((a, b) => a.localeCompare(b, "en", { numeric: true }));

    if (!files.length) continue;

    const images = [];
    const colors = [];
    for (const file of files) {
      const relUrl = `./assets/gallery/${folder}/${file}`;
      images.push(relUrl);
      const base = path.parse(file).name;
      if (/(?:^|[-_])(color|thumb)(?:[-_.]|$)/i.test(base)) {
        const cInfo = detectColor(base);
        if (cInfo && !colors.some((x) => x.name === cInfo.name)) {
          colors.push({ name: cInfo.name, hex: cInfo.hex, image: relUrl });
        }
      }
    }
    manifest[folder] = { images, colors };
  }

  fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true });
  fs.writeFileSync(OUT_FILE, JSON.stringify(manifest, null, 2) + "\n", "utf8");
  return manifest;
}

const res = buildManifest();
console.log(`[OK] Da cap nhat data/gallery-manifest.json (${Object.keys(res).length} may):`);
for (const [slug, info] of Object.entries(res)) {
  const cList = info.colors.map((c) => c.fallback ? `${c.name} (tam dung 18 Pro)` : c.name).join(", ");
  console.log(`  - ${slug}: ${info.images.length} anh | Mau: [${cList}]`);
}