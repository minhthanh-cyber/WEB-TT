import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PRODUCTS_FILE = path.join(ROOT, "data", "products.json");
const OUT_ROOT = path.join(ROOT, "assets", "images", "products");
const OUT_JSON = path.join(ROOT, "data", "product-colors.json");
const MANUAL_MAP_FILE = path.join(OUT_ROOT, "_MANUAL-MAP.json");
const APPLE_REPORT_CSV = path.join(OUT_ROOT, "_DANH-SACH-APPLE-CAN-THEM.csv");
const GUIDE_FILE = path.join(OUT_ROOT, "_HUONG-DAN.txt");
const IMG_EXT = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);

// Map co dinh cho 3 anh trong D:\image-web\Product\Apple khong ghi ten mau trong ten file
const NO_COLOR_OVERRIDES = {
  "ip16-thumb-1-650x650": { slug: "iphone-16", color: "Xanh dương" },
  "iphone-17-pro-max-thumb-650x650": { slug: "iphone-17-pro-max", color: "Xanh dương" },
  "iphone-18-pro-max-thumb-650x650": { slug: "iphone-18-pro-max", color: "Đỏ" }
};

// Tu dien mau sac (tu dai -> ngan, kem bat loi go "sliver")
const COLOR_DICT = [
  { keys: ["titan-sa-mac", "desert-titanium", "sa-mac", "desert"], canon: "Titan Sa Mạc" },
  { keys: ["titan-tu-nhien", "natural-titanium", "tu-nhien", "natural"], canon: "Titan Tự Nhiên" },
  { keys: ["titan-trang", "white-titanium"], canon: "Titan Trắng" },
  { keys: ["titan-den", "black-titanium"], canon: "Titan Đen" },
  { keys: ["titan-xanh", "blue-titanium"], canon: "Titan Xanh" },
  { keys: ["bang-thanh", "ice-blue", "xanh-bang", "glacier", "mist-blue", "sky-blue", "xanh-troi"], canon: "Băng thanh" },
  { keys: ["xanh-duong", "ultramarine", "pacific-blue", "sierra-blue", "deep-blue", "navy", "cobalt", "xanh-dam", "xanh-bien", "xanh-da-troi", "blue"], canon: "Xanh dương" },
  { keys: ["xanh-la", "wintergreen", "mint", "sage", "emerald", "jade", "teal", "alpine-green", "hazel", "xanh-reu", "xanh-ngoc", "green"], canon: "Xanh lá" },
  { keys: ["rose-quartz", "sakura", "peony", "blush", "hong", "pink", "rose"], canon: "Hồng" },
  { keys: ["burgundy", "do-ruou", "do-man", "wine", "crimson", "maroon", "do", "red"], canon: "Đỏ" },
  { keys: ["cosmic-orange", "cam-vu-tru", "orange", "cam", "coral", "peach"], canon: "Cam" },
  { keys: ["light-gold", "lemongrass", "champagne", "vang-dong", "vang-nhat", "vang", "gold", "yellow", "amber", "bronze", "copper"], canon: "Vàng" },
  { keys: ["tim-oai-huong", "lavender", "violet", "purple", "iris", "indigo", "tim"], canon: "Tím" },
  { keys: ["obsidian", "midnight", "graphite", "space-black", "jet-black", "phantom-black", "matte-black", "den", "black"], canon: "Đen" },
  { keys: ["cloud-white", "porcelain", "starlight", "trang-su", "kem", "cream", "pearl", "ivory", "trang", "white"], canon: "Trắng" },
  { keys: ["moonstone", "silver", "sliver", "bac", "chrome", "platinum"], canon: "Bạc" },
  { keys: ["slate", "charcoal", "gray", "grey", "xam", "titan-xam"], canon: "Xám" },
  { keys: ["xanh"], canon: "Xanh dương" }
];

const IGNORE_FOLDER_NAMES = new Set(["products", "product", "apple", "samsung", "google", "xiaomi", "oppo", "vivo", "realme", "honor", "huawei", "oneplus", "sony", "asus", "nothing", "motorola", "nubia", "tecno", "infinix", "meizu", "khac"]);

function stripAccents(str) {
  return String(str || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/gi, "d")
    .toLowerCase();
}

function normToken(str) {
  return stripAccents(str)
    .replace(/\bpromax\b/g, "pro-max")
    .replace(/\bproxl\b/g, "pro-xl")
    .replace(/\bprofold\b/g, "pro-fold")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .replace(/(^|-)ip-?(\d{1,2}[a-z]?)(?=-|$)/g, "$1iphone-$2");
}

function escRx(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function csvEsc(val) {
  return `"${String(val ?? "").replace(/"/g, '""')}"`;
}

function inferBrand(item, name) {
  const b = String(item.brand || item.manufacturer || item.hang || "").trim();
  if (b && !/^iphone$/i.test(b)) return b;
  const n = name.toLowerCase();
  if (n.includes("iphone") || /^iphone$/i.test(b)) return "Apple";
  if (n.includes("galaxy") || n.includes("samsung")) return "Samsung";
  if (n.includes("redmi") || n.includes("poco") || n.includes("xiaomi")) return "Xiaomi";
  if (n.includes("oppo")) return "OPPO";
  if (n.includes("vivo") || n.includes("iqoo")) return "vivo";
  if (n.includes("realme")) return "realme";
  if (n.includes("honor")) return "Honor";
  if (n.includes("huawei")) return "Huawei";
  if (n.includes("oneplus")) return "OnePlus";
  if (n.includes("pixel")) return "Google";
  return b || "Khác";
}

function extractColors(item) {
  const out = [];
  const seen = new Set();
  const pushVal = (v) => {
    if (!v) return;
    if (typeof v === "string") {
      for (const p of v.split(/[,;|]/)) {
        const t = p.trim();
        if (!t || /^#[0-9a-f]{3,8}$/i.test(t)) continue;
        const k = normToken(t);
        if (k && !seen.has(k)) { seen.add(k); out.push(t); }
      }
      return;
    }
    if (Array.isArray(v)) { v.forEach(pushVal); return; }
    if (typeof v === "object") {
      const lbl = v.name || v.label || v.title || v.color_name || v.color || v.ten;
      if (lbl && typeof lbl === "string") pushVal(lbl);
    }
  };
  pushVal(item.colors);
  pushVal(item.color_options);
  pushVal(item.colorOptions);
  pushVal(item.colours);
  if (Array.isArray(item.variants)) {
    for (const vr of item.variants) {
      if (vr && typeof vr === "object") pushVal(vr.color || vr.color_name || vr.colorName);
    }
  }
  return out;
}

function detectCanonFromToken(tok) {
  if (!tok) return "";
  for (const entry of COLOR_DICT) {
    for (const k of entry.keys) {
      const rx = new RegExp(`(?:^|-)${escRx(k)}(?:$|-)`);
      if (rx.test(tok)) return entry.canon;
    }
  }
  return "";
}

function cleanColorRemainder(rem) {
  return rem
    .split("-")
    .filter((t) => {
      if (!t) return false;
      if (/^(thumb|color|mau|anh|hero|front|back|side|series|all|chung|chinh|hang|full|new)$/.test(t)) return false;
      if (/^\d+x\d+$/.test(t)) return false;
      if (/^\d+(gb|tb)$/.test(t)) return false;
      if (/^\d{8,}$/.test(t)) return false;
      if (/^\d{1,2}$/.test(t)) return false;
      return true;
    })
    .join("-");
}

function pickColorLabel(rem, productColors) {
  const cleaned = cleanColorRemainder(rem);
  if (!cleaned) return "";

  for (const pc of productColors) {
    const npc = normToken(pc);
    if (!npc) continue;
    const rx = new RegExp(`(?:^|-)${escRx(npc)}(?:$|-)`);
    if (rx.test(cleaned)) return pc;
  }

  const canon = detectCanonFromToken(cleaned);
  if (canon) {
    for (const pc of productColors) {
      const pCanon = detectCanonFromToken(normToken(pc));
      if (pCanon && pCanon === canon) return pc;
    }
    return canon;
  }
  return "";
}

function collectImages(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) {
      if (!ent.name.startsWith("_")) collectImages(full, out);
    } else if (ent.isFile() && IMG_EXT.has(path.extname(ent.name).toLowerCase())) {
      out.push(full);
    }
  }
  return out;
}

function toWebUrl(absPath) {
  const rel = path.relative(ROOT, absPath).split(path.sep);
  return "./" + rel.map((seg) => encodeURIComponent(seg)).join("/");
}

// 1) Doc data/products.json
const raw = fs.readFileSync(PRODUCTS_FILE, "utf8").replace(/^\uFEFF/, "");
const parsed = JSON.parse(raw);
const list = Array.isArray(parsed)
  ? parsed
  : (Array.isArray(parsed.products) ? parsed.products : (Array.isArray(parsed.data) ? parsed.data : (Array.isArray(parsed.items) ? parsed.items : [])));

if (!list.length) {
  throw new Error("Khong doc duoc danh sach san pham trong data/products.json");
}

const products = [];
const seenSlugs = new Set();
const allSlugs = new Set();

for (const item of list) {
  if (!item || typeof item !== "object") continue;
  const name = String(item.name || item.title || item.model || item.product_name || "").trim();
  if (!name) continue;
  const slug = normToken(String(item.slug || "").trim() || name);
  if (!slug || seenSlugs.has(slug)) continue;
  seenSlugs.add(slug);
  allSlugs.add(slug);

  const brand = inferBrand(item, name);
  const colors = extractColors(item);
  const bNorm = normToken(brand);
  const aliases = new Set([slug, normToken(name)]);
  if (bNorm && slug.startsWith(bNorm + "-")) aliases.add(slug.slice(bNorm.length + 1));
  const nNorm = normToken(name);
  if (bNorm && nNorm.startsWith(bNorm + "-")) aliases.add(nNorm.slice(bNorm.length + 1));
  products.push({ slug, name, brand, colors, aliases: Array.from(aliases).filter((a) => a.length >= 2) });
}

// Ho tro alias iphone-air <-> iphone-17-air neu web chi co 1 trong 2 ten
const hasIpAir = products.find((p) => p.aliases.includes("iphone-air"));
const hasIp17Air = products.find((p) => p.aliases.includes("iphone-17-air"));
if (hasIpAir && !hasIp17Air) hasIpAir.aliases.push("iphone-17-air");
if (hasIp17Air && !hasIpAir) hasIp17Air.aliases.push("iphone-air");

// Sap xep alias dai -> ngan (tranh nham iphone-18-pro-max thanh iphone-18-pro, iphone-17e thanh iphone-17)
const aliasTable = [];
for (const p of products) {
  for (const a of p.aliases) {
    aliasTable.push({ alias: a, product: p, len: a.length });
  }
}
aliasTable.sort((a, b) => b.len - a.len);

function findProductByHint(slugHint) {
  const nh = normToken(slugHint);
  const exact = products.find((p) => p.slug === nh || p.aliases.includes(nh));
  if (exact) return exact;
  return null;
}

// 2) Tao template _MANUAL-MAP.json neu chua co (de ban gan tay file khong ghi ten mau)
fs.mkdirSync(OUT_ROOT, { recursive: true });
if (!fs.existsSync(MANUAL_MAP_FILE)) {
  fs.writeFileSync(
    MANUAL_MAP_FILE,
    JSON.stringify({
      "_huong_dan": "Neu co file nao chua tu dong nhan ra mau/may, them theo mau: \"Apple/ten-file.jpg\": { \"slug\": \"iphone-air\", \"color\": \"Vang\" }"
    }, null, 2) + "\n",
    "utf8"
  );
}
let manualMap = {};
try {
  manualMap = JSON.parse(fs.readFileSync(MANUAL_MAP_FILE, "utf8").replace(/^\uFEFF/, ""));
} catch {
  manualMap = {};
}

// 3) Quet toan bo anh trong assets/images/products (ca thu muc phang Apple/ lan thu muc Series)
const imageFiles = collectImages(OUT_ROOT);
const bestMatch = new Map();
const unmatched = [];

function recordCandidate(slug, color, absPath, score) {
  const key = `${slug}::${normToken(color)}`;
  const size = fs.statSync(absPath).size;
  const prev = bestMatch.get(key);
  if (!prev || score > prev.score || (score === prev.score && size > prev.size)) {
    bestMatch.set(key, { slug, color, url: toWebUrl(absPath), score, size });
  }
}

for (const absPath of imageFiles) {
  const relPosix = path.relative(OUT_ROOT, absPath).split(path.sep).join("/");
  const fileName = path.basename(absPath);
  const baseRaw = path.parse(fileName).name;
  const baseNorm = normToken(baseRaw);

  if (/(?:^|-)200x200(?:$|-)/.test(baseNorm)) continue;

  // Uu tien 1: Khai bao tay trong _MANUAL-MAP.json
  const mEntry = manualMap[relPosix] || manualMap[fileName];
  if (mEntry && typeof mEntry === "object" && mEntry.slug && mEntry.color) {
    const mp = findProductByHint(mEntry.slug);
    recordCandidate(mp ? mp.slug : normToken(mEntry.slug), String(mEntry.color).trim(), absPath, 200);
    continue;
  }

  // Uu tien 2: Map co dinh cho 3 anh Apple khong ghi mau trong ten file
  const rawBaseKey = stripAccents(baseRaw).replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  if (NO_COLOR_OVERRIDES[rawBaseKey]) {
    const ov = NO_COLOR_OVERRIDES[rawBaseKey];
    const op = findProductByHint(ov.slug);
    if (op) {
      const alignedColor = pickColorLabel(normToken(ov.color), op.colors) || ov.color;
      recordCandidate(op.slug, alignedColor, absPath, 150);
      continue;
    }
  }

  const isFeatureSlide = /-(?:[2-9]|1\d)-\d{8,}/.test(baseNorm);
  let score = isFeatureSlide ? 20 : 100;
  if (/(?:^|-)(thumb|color|mau)(?:$|-)/.test(baseNorm)) score += 20;

  let hit = null;
  for (const row of aliasTable) {
    const rx = new RegExp(`(?:^|-)${escRx(row.alias)}(?:$|-)`);
    if (rx.test(baseNorm)) { hit = row; break; }
  }

  if (hit) {
    const rx = new RegExp(`(?:^|-)${escRx(hit.alias)}(?:$|-)`);
    const rem = baseNorm.replace(rx, "-").replace(/-+/g, "-").replace(/^-+|-+$/g, "");
    let color = pickColorLabel(rem, hit.product.colors);

    // Fallback neu ten thu muc cha la ten mau (vd: ...\Đen\01.jpg)
    if (!color) {
      const parentName = path.basename(path.dirname(absPath));
      if (!IGNORE_FOLDER_NAMES.has(normToken(parentName))) {
        color = pickColorLabel(normToken(parentName), hit.product.colors);
      }
    }

    if (color) {
      recordCandidate(hit.product.slug, color, absPath, score);
      continue;
    }
    unmatched.push(`${relPosix}  --> khop may "${hit.product.name}" nhung thieu ten mau`);
    continue;
  }

  unmatched.push(`${relPosix}  --> chua tim thay may khop trong products.json`);
}

// 4) Xuat data/product-colors.json
const outMap = {};
for (const m of bestMatch.values()) {
  if (!outMap[m.slug]) outMap[m.slug] = {};
  outMap[m.slug][m.color] = m.url;
}
fs.mkdirSync(path.dirname(OUT_JSON), { recursive: true });
fs.writeFileSync(OUT_JSON, JSON.stringify(outMap, null, 2) + "\n", "utf8");

// 5) Xuat bang doi chieu rieng cho hang Apple (mau nao da co / mau nao con thieu)
const appleRows = [
  ["Ten may Apple", "Slug", "Mau sac tren web", "Trang thai", "File anh dang dung"].map(csvEsc).join(",")
];
for (const p of products.filter((x) => /apple/i.test(x.brand))) {
  const matchedColors = outMap[p.slug] || {};
  const matchedKeys = Object.keys(matchedColors);
  const allColors = new Set([...p.colors, ...matchedKeys]);
  if (!allColors.size) {
    appleRows.push([p.name, p.slug, "(chua khai bao)", "Chua co anh", `${p.slug}-den.jpg`].map(csvEsc).join(","));
    continue;
  }
  for (const c of allColors) {
    const cCanon = detectCanonFromToken(normToken(c));
    const hitKey = matchedKeys.find((k) => normToken(k) === normToken(c) || (cCanon && detectCanonFromToken(normToken(k)) === cCanon));
    appleRows.push([
      p.name,
      p.slug,
      c,
      hitKey ? "DA CO" : "CHUA CO",
      hitKey ? matchedColors[hitKey] : `(goi y: ${p.slug}-${normToken(c)}.jpg)`
    ].map(csvEsc).join(","));
  }
}
fs.writeFileSync(APPLE_REPORT_CSV, "\uFEFF" + appleRows.join("\r\n") + "\r\n", "utf8");

const guide = [
  "HUONG DAN THEM ANH MAU SAC THU CONG (WEB-TT)",
  "===========================================",
  "1. Mo D:\\WEB-TT\\assets\\images\\products\\Apple\\ (hoac thu muc hang khac: Samsung, Google...)",
  "2. Chep anh vao va dat ten theo dang: <ten-may>-<mau>.jpg (.webp/.png/.avif)",
  "   Vi du: iphone-18-pro-den.jpg, iphone-18-pro-max-bac.jpg, iphone-16-hong.jpg",
  "3. Neu file khong co ten mau hoac chua khop, mo file _MANUAL-MAP.json va khai bao tay:",
  '   "Apple/ten-file.jpg": { "slug": "iphone-air", "color": "Vàng" }',
  "4. Xem danh sach may Apple nao da co / thieu mau tai: _DANH-SACH-APPLE-CAN-THEM.csv",
  "5. Sau khi them anh xong, chay lenh cap nhat va deploy:",
  '   cd D:\\WEB-TT; node scripts/sync-colors.mjs; git add -A; git commit -m "chore(colors): add colors"; git push origin main; npx vercel --prod --yes'
].join("\r\n") + "\r\n";
fs.writeFileSync(GUIDE_FILE, guide, "utf8");

const matchedModels = Object.keys(outMap).sort();
console.log(`\n[OK] Da quet ${imageFiles.length} anh -> gan dung ${matchedModels.length} thiet bi trong data/product-colors.json:`);
for (const slug of matchedModels) {
  console.log(`  - ${slug}: [${Object.keys(outMap[slug]).join(", ")}]`);
}
if (unmatched.length) {
  console.log(`\n[LUU Y] ${unmatched.length} file chua tu dong khop (hay xem hoac them vao _MANUAL-MAP.json):`);
  for (const u of unmatched) console.log(`  ? ${u}`);
}
console.log(`\n[OK] Bao cao mau Apple: ${APPLE_REPORT_CSV}`);