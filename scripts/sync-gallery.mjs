import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const GALLERY_ROOT = path.join(ROOT, "assets", "gallery");
const OUT_FILE = path.join(ROOT, "data", "gallery-manifest.json");
const IMG_EXT = new Set([".webp", ".jpg", ".jpeg", ".png", ".avif"]);

const COLOR_MAP = [
  { key: "bang-thanh", name: "Băng thanh", hex: "#b8cde0" },
  { key: "glacier", name: "Băng thanh", hex: "#b8cde0" },
  { key: "titan-sa-mac", name: "Titan Sa Mạc", hex: "#c2a288" },
  { key: "titan-tu-nhien", name: "Titan Tự Nhiên", hex: "#9e988f" },
  { key: "titan-trang", name: "Titan Trắng", hex: "#e8e6e1" },
  { key: "titan-den", name: "Titan Đen", hex: "#2b2b2d" },
  { key: "den", name: "Đen", hex: "#1f2022" },
  { key: "black", name: "Đen", hex: "#1f2022" },
  { key: "do", name: "Đỏ", hex: "#7c1f2c" },
  { key: "red", name: "Đỏ", hex: "#7c1f2c" },
  { key: "bac", name: "Bạc", hex: "#d8dade" },
  { key: "silver", name: "Bạc", hex: "#d8dade" },
  { key: "trang", name: "Trắng", hex: "#f5f5f7" },
  { key: "white", name: "Trắng", hex: "#f5f5f7" },
  { key: "vang", name: "Vàng", hex: "#dfc28c" },
  { key: "gold", name: "Vàng", hex: "#dfc28c" },
  { key: "xanh-la", name: "Xanh lá", hex: "#3c8c64" },
  { key: "xanh", name: "Xanh dương", hex: "#4f86c6" },
  { key: "blue", name: "Xanh dương", hex: "#4f86c6" },
  { key: "tim", name: "Tím", hex: "#8b78b8" },
  { key: "hong", name: "Hồng", hex: "#f2a7be" },
  { key: "cam", name: "Cam", hex: "#e86a2c" }
];

function detectColorFromName(base) {
  const low = base.toLowerCase();
  if (!/(?:^|[-_])color[-_]/i.test(low)) return null;
  for (const c of COLOR_MAP) {
    if (low.includes(c.key)) return c;
  }
  return null;
}

export function buildManifest() {
  const manifest = {};
  if (!fs.existsSync(GALLERY_ROOT)) return manifest;

  const dirs = fs.readdirSync(GALLERY_ROOT, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort();

  for (const slug of dirs) {
    const dirPath = path.join(GALLERY_ROOT, slug);
    const files = fs.readdirSync(dirPath, { withFileTypes: true })
      .filter((f) => f.isFile() && IMG_EXT.has(path.extname(f.name).toLowerCase()))
      .map((f) => f.name)
      .sort((a, b) => a.localeCompare(b, "en", { numeric: true }));

    if (!files.length) continue;

    const images = [];
    const colors = [];

    for (const file of files) {
      const relUrl = `./assets/gallery/${slug}/${file}`;
      images.push(relUrl);
      const base = path.parse(file).name;
      const cInfo = detectColorFromName(base);
      if (cInfo && !colors.some((x) => x.name === cInfo.name)) {
        colors.push({
          name: cInfo.name,
          hex: cInfo.hex,
          image: relUrl
        });
      }
    }

    manifest[slug] = { images, colors };
  }

  fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true });
  fs.writeFileSync(OUT_FILE, JSON.stringify(manifest, null, 2) + "\n", "utf8");
  return manifest;
}

const res = buildManifest();
const keys = Object.keys(res);
console.log(`[OK] Da cap nhat data/gallery-manifest.json (${keys.length} may):`);
for (const k of keys) {
  console.log(`  - ${k}: ${res[k].images.length} anh, ${res[k].colors.length} mau`);
}