import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PRODUCTS_FILE = path.join(ROOT, "data", "products.json");
const OUT_ROOT = path.join(ROOT, "assets", "images", "products");
const OUT_JSON = path.join(ROOT, "data", "product-colors.json");
const OUT_CSV = path.join(OUT_ROOT, "_DANH-SACH-FILE-MAU.csv");
const OUT_GUIDE = path.join(OUT_ROOT, "_HUONG-DAN.txt");
const IMG_EXT = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);
const ARGS = new Set(process.argv.slice(2));
const DO_ORGANIZE = ARGS.has("--organize");

// Sap xep tu dai -> ngan de tranh nham "xanh-la" thanh "xanh", "red" thanh "redmi"
const COLOR_DICT = [
  { keys: ["titan-sa-mac", "desert-titanium", "sa-mac", "desert"], canon: "Titan Sa Mạc" },
  { keys: ["titan-tu-nhien", "natural-titanium", "tu-nhien", "natural"], canon: "Titan Tự Nhiên" },
  { keys: ["titan-trang", "white-titanium"], canon: "Titan Trắng" },
  { keys: ["titan-den", "black-titanium"], canon: "Titan Đen" },
  { keys: ["titan-xanh", "blue-titanium"], canon: "Titan Xanh" },
  { keys: ["bang-thanh", "ice-blue", "xanh-bang", "glacier", "mist-blue"], canon: "Băng thanh" },
  { keys: ["xanh-duong", "ultramarine", "pacific-blue", "sierra-blue", "navy", "cobalt", "sky-blue", "deep-blue", "blue", "xanh-bien", "xanh-da-troi"], canon: "Xanh dương" },
  { keys: ["xanh-la", "wintergreen", "mint", "sage", "emerald", "jade", "teal", "alpine-green", "hazel", "green", "xanh-re", "xanh-ngoc", "xanh-reu"], canon: "Xanh lá" },
  { keys: ["xanh-xam", "bay"], canon: "Xanh dương" },
  { keys: ["rose-quartz", "sakura", "peony", "blush", "hong", "pink", "rose"], canon: "Hồng" },
  { keys: ["burgundy", "do-ruou", "wine", "crimson", "maroon", "do", "red"], canon: "Đỏ" },
  { keys: ["cosmic-orange", "orange", "cam", "coral", "peach"], canon: "Cam" },
  { keys: ["lemongrass", "champagne", "vang-dong", "vang", "gold", "yellow", "amber", "bronze", "copper"], canon: "Vàng" },
  { keys: ["lavender", "violet", "purple", "iris", "indigo", "tim"], canon: "Tím" },
  { keys: ["obsidian", "midnight", "graphite", "space-black", "jet-black", "phantom-black", "matte-black", "den", "black"], canon: "Đen" },
  { keys: ["porcelain", "starlight", "trang-su", "su", "kem", "cream", "pearl", "ivory", "trang", "white"], canon: "Trắng" },
  { keys: ["moonstone", "silver", "bac", "chrome", "platinum"], canon: "Bạc" },
  { keys: ["slate", "charcoal", "gray", "grey", "xam", "titan-xam"], canon: "Xám" },
  { keys: ["xanh"], canon: "Xanh dương" }
];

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
    .replace(/^-+|-+$/g, "");
}

function sanitizeName(str, fallback = "Khac") {
  let s = String(str ?? "")
    .replace(/[\\/:*?"<>|\u0000-\u001F]+/g, "-")
    .replace(/\s+/g, " ")
    .replace(/^[.\s]+|[.\s]+$/g, "");
  if (!s) s = fallback;
  if (/^(con|prn|aux|nul|com[1-9]|lpt[1-9])$/i.test(s)) s += "_";
  return s;
}

function escRx(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function csvEsc(val) {
  return `"${String(val ?? "").replace(/"/g, '""')}"`;
}

function inferBrand(item, name) {
  const b = String(item.brand || item.manufacturer || item.hang || "").trim();
  if (b) return b;
  const n = name.toLowerCase();
  if (n.includes("iphone")) return "Apple";
  if (n.includes("galaxy") || n.includes("samsung")) return "Samsung";
  if (n.includes("redmi") || n.includes("poco") || n.includes("xiaomi")) return "Xiaomi";
  if (n.includes("oppo")) return "OPPO";
  if (n.includes("vivo") || n.includes("iqoo")) return "vivo";
  if (n.includes("realme")) return "realme";
  if (n.includes("honor")) return "Honor";
  if (n.includes("huawei")) return "Huawei";
  if (n.includes("oneplus")) return "OnePlus";
  if (n.includes("pixel")) return "Google";
  if (n.includes("xperia") || n.includes("sony")) return "Sony";
  if (n.includes("rog") || n.includes("zenfone") || n.includes("asus")) return "ASUS";
  if (n.includes("nothing") || n.includes("cmf")) return "Nothing";
  if (n.includes("moto") || n.includes("motorola") || n.includes("razr")) return "Motorola";
  if (n.includes("redmagic") || n.includes("red magic") || n.includes("nubia")) return "Nubia";
  if (n.includes("tecno")) return "Tecno";
  if (n.includes("infinix")) return "Infinix";
  if (n.includes("meizu")) return "Meizu";
  return "Khác";
}

function getSeriesName(item, brand, name) {
  const b = brand.toLowerCase();
  const n = name;
  let m;

  if (b.includes("apple") || /\biphone\b/i.test(n)) {
    if ((m = n.match(/\biphone\s*(\d{1,2})/i))) return `iPhone ${m[1]} Series`;
    if (/\biphone\s*air\b/i.test(n)) return "iPhone Air Series";
    if (/\biphone\s*se\b/i.test(n)) return "iPhone SE Series";
    if (/\biphone\s*x/i.test(n)) return "iPhone X Series";
    return "iPhone Series";
  }
  if (b.includes("google") || /\bpixel\b/i.test(n)) {
    if ((m = n.match(/\bpixel\s*(\d{1,2})/i))) return `Pixel ${m[1]} Series`;
    if (/\bfold\b/i.test(n)) return "Pixel Fold Series";
    return "Pixel Series";
  }
  if (b.includes("samsung") || /\bgalaxy\b/i.test(n)) {
    if ((m = n.match(/\bgalaxy\s*s\s*(\d{2})/i))) return `Galaxy S${m[1]} Series`;
    if ((m = n.match(/\bgalaxy\s*z\s*(?:fold|flip)\s*(\d)/i))) return `Galaxy Z${m[1]} Series`;
    if (/\bgalaxy\s*z\b|\bz\s*fold\b|\bz\s*flip\b/i.test(n)) return "Galaxy Z Series";
    if (/\bgalaxy\s*a\s*\d/i.test(n)) return "Galaxy A Series";
    if (/\bgalaxy\s*m\s*\d/i.test(n)) return "Galaxy M Series";
    if (/\bgalaxy\s*f\s*\d/i.test(n)) return "Galaxy F Series";
    if (/\bgalaxy\s*note\b/i.test(n)) return "Galaxy Note Series";
    return "Galaxy Series";
  }
  if (b.includes("xiaomi") || b.includes("redmi") || b.includes("poco")) {
    if ((m = n.match(/\bredmi\s*note\s*(\d{1,2})/i))) return `Redmi Note ${m[1]} Series`;
    if ((m = n.match(/\bredmi\s*turbo\s*(\d{1,2})/i))) return `Redmi Turbo ${m[1]} Series`;
    if ((m = n.match(/\bredmi\s*k\s*(\d{2})/i))) return `Redmi K${m[1]} Series`;
    if (/\bredmi\s*a\s*\d/i.test(n)) return "Redmi A Series";
    if ((m = n.match(/\bredmi\s*(\d{1,2})/i))) return `Redmi ${m[1]} Series`;
    if ((m = n.match(/\bpoco\s*([a-z])\s*(\d)/i))) return `POCO ${m[1].toUpperCase()}${m[2]} Series`;
    if (/\bpoco\b/i.test(n)) return "POCO Series";
    if (/\bmix\b/i.test(n)) return "Xiaomi MIX Series";
    if (/\bcivi\b/i.test(n)) return "Xiaomi Civi Series";
    if ((m = n.match(/\bxiaomi\s*(\d{1,2})/i))) return `Xiaomi ${m[1]} Series`;
    return "Xiaomi Series";
  }
  if (b.includes("oppo")) {
    if ((m = n.match(/\bfind\s*x\s*(\d{1,2})/i))) return `Find X${m[1]} Series`;
    if ((m = n.match(/\bfind\s*n\s*(\d{1,2})/i))) return `Find N${m[1]} Series`;
    if (/\bfind\b/i.test(n)) return "Find Series";
    if ((m = n.match(/\breno\s*(\d{1,2})/i))) return `Reno ${m[1]} Series`;
    if (/\ba\s*\d/i.test(n)) return "A Series";
    if (/\bk\s*\d/i.test(n)) return "K Series";
    return "OPPO Series";
  }
  if (b.includes("vivo") || b.includes("iqoo")) {
    if ((m = n.match(/\biqoo\s*neo\s*(\d{1,2})/i))) return `iQOO Neo ${m[1]} Series`;
    if ((m = n.match(/\biqoo\s*z\s*(\d{1,2})/i))) return `iQOO Z${m[1]} Series`;
    if ((m = n.match(/\biqoo\s*(\d{1,2})/i))) return `iQOO ${m[1]} Series`;
    if ((m = n.match(/\bx\s*(\d{2,3})/i))) return `X${m[1]} Series`;
    if ((m = n.match(/\bv\s*(\d{2})/i))) return `V${m[1]} Series`;
    if (/\by\s*\d/i.test(n)) return "Y Series";
    if ((m = n.match(/\bs\s*(\d{2})/i))) return `S${m[1]} Series`;
    return "vivo Series";
  }
  if (b.includes("oneplus")) {
    if ((m = n.match(/\boneplus\s*(\d{1,2})/i))) return `OnePlus ${m[1]} Series`;
    if ((m = n.match(/\bace\s*(\d)/i))) return `Ace ${m[1]} Series`;
    if ((m = n.match(/\bnord\s*(\d)/i))) return `Nord ${m[1]} Series`;
    if (/\bopen\b/i.test(n)) return "Open Series";
    return "OnePlus Series";
  }
  if (b.includes("honor")) {
    if ((m = n.match(/\bmagic\s*(\d)/i))) return `Magic ${m[1]} Series`;
    if ((m = n.match(/\bhonor\s*(\d{2,3})/i))) return `Honor ${m[1]} Series`;
    if (/\bpower\b/i.test(n)) return "Power Series";
    if (/\bgt\b|\bwin\b/i.test(n)) return "GT / Win Series";
    if (/\bx\s*\d/i.test(n)) return "X Series";
    return "Honor Series";
  }
  if (b.includes("huawei")) {
    if ((m = n.match(/\bpura\s*(\d{2})/i))) return `Pura ${m[1]} Series`;
    if ((m = n.match(/\bmate\s*(\d{2})/i))) return `Mate ${m[1]} Series`;
    if ((m = n.match(/\bnova\s*(\d{2})/i))) return `nova ${m[1]} Series`;
    if (/\bpocket\b/i.test(n)) return "Pocket Series";
    return "Huawei Series";
  }
  if (b.includes("realme")) {
    if ((m = n.match(/\bgt\s*(\d{1,2})/i))) return `GT ${m[1]} Series`;
    if ((m = n.match(/\bneo\s*(\d{1,2})/i))) return `Neo ${m[1]} Series`;
    if ((m = n.match(/\brealme\s*(\d{1,2})/i))) return `realme ${m[1]} Series`;
    if (/\bnote\b/i.test(n)) return "Note Series";
    if (/\bc\s*\d/i.test(n)) return "C Series";
    if (/\bp\s*\d/i.test(n)) return "P Series";
    return "realme Series";
  }
  if (b.includes("sony")) {
    if ((m = n.match(/\bxperia\s*(\d{1,2})/i))) return `Xperia ${m[1]} Series`;
    return "Xperia Series";
  }
  if (b.includes("asus")) {
    if ((m = n.match(/\brog\s*phone\s*(\d)/i))) return `ROG Phone ${m[1]} Series`;
    if ((m = n.match(/\bzenfone\s*(\d{1,2})/i))) return `Zenfone ${m[1]} Series`;
    return "ASUS Series";
  }
  if (b.includes("nothing") || b.includes("cmf")) {
    return /\bcmf\b/i.test(n) ? "CMF Series" : "Nothing Phone Series";
  }
  if (b.includes("motorola") || b.includes("moto")) {
    if (/\brazr\b/i.test(n)) return "Razr Series";
    if (/\bedge\b/i.test(n)) return "Edge Series";
    if (/\bmoto\s*g/i.test(n)) return "Moto G Series";
    return "Motorola Series";
  }
  if (b.includes("nubia") || b.includes("redmagic") || b.includes("red magic")) {
    if ((m = n.match(/\bred\s*magic\s*(\d{1,2})/i))) return `RedMagic ${m[1]} Series`;
    if (/\bflip\b/i.test(n)) return "Flip Series";
    return "Nubia Series";
  }
  const rawSeries = String(item.series || item.line || "").trim();
  if (rawSeries && !/^(phone|dien[- ]?thoai|smartphone|mobile)$/i.test(rawSeries)) {
    return /series$/i.test(rawSeries) ? rawSeries : `${rawSeries} Series`;
  }
  return `${brand} Series`;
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
  const parts = rem.split("-").filter((t) => {
    if (!t) return false;
    if (/^(thumb|color|mau|anh|hero|front|back|side|series|all|chung|chinh|hang|full|new)$/.test(t)) return false;
    if (/^\d+x\d+$/.test(t)) return false;
    if (/^\d+(gb|tb)$/.test(t)) return false;
    if (/^\d{8,}$/.test(t)) return false;
    if (/^\d{1,2}$/.test(t)) return false;
    return true;
  });
  return parts.join("-");
}

function pickColorLabel(rem, productColors) {
  const cleaned = cleanColorRemainder(rem);
  if (!cleaned) return "";

  // 1) Uu tien khop dung ten mau co trong data/products.json cua may do
  for (const pc of productColors) {
    const npc = normToken(pc);
    if (!npc) continue;
    const rx = new RegExp(`(?:^|-)${escRx(npc)}(?:$|-)`);
    if (rx.test(cleaned)) return pc;
  }

  // 2) Khop tu dien mau sac Viet/Anh
  const canon = detectCanonFromToken(cleaned);
  if (canon) {
    // Neu may co ten mau cung nhom (vd: Obsidian <-> Den), tra ve ten mau goc cua may
    for (const pc of productColors) {
      const pCanon = detectCanonFromToken(normToken(pc));
      if (pCanon && pCanon === canon) return pc;
    }
    return canon;
  }
  return "";
}

function folderHasFiles(dir) {
  if (!fs.existsSync(dir)) return false;
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, ent.name);
    if (ent.isFile()) return true;
    if (ent.isDirectory() && folderHasFiles(full)) return true;
  }
  return false;
}

function removeEmptyNonTargetDirs(dir, keepSet) {
  if (!fs.existsSync(dir)) return 0;
  let removed = 0;
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!ent.isDirectory()) continue;
    const full = path.join(dir, ent.name);
    removed += removeEmptyNonTargetDirs(full, keepSet);
    const normFull = path.resolve(full).toLowerCase();
    if (!keepSet.has(normFull) && !folderHasFiles(full)) {
      fs.rmSync(full, { recursive: true, force: true });
      removed++;
    }
  }
  return removed;
}

function collectImages(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) {
      if (!ent.name.startsWith("_")) collectImages(full, out);
    } else if (ent.isFile()) {
      const ext = path.extname(ent.name).toLowerCase();
      if (IMG_EXT.has(ext)) out.push(full);
    }
  }
  return out;
}

function toWebUrl(absPath) {
  const rel = path.relative(ROOT, absPath).split(path.sep);
  return "./" + rel.map((seg) => encodeURIComponent(seg)).join("/");
}

// 1) Doc danh sach san pham tu data/products.json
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
const seriesMap = new Map(); // seriesNormKey -> { brand, series, products: [] }
const keepDirs = new Set();
const brandCounts = new Map();

for (const item of list) {
  if (!item || typeof item !== "object") continue;
  const name = String(item.name || item.title || item.model || item.product_name || "").trim();
  if (!name) continue;
  const slug = normToken(String(item.slug || "").trim() || name);
  if (!slug || seenSlugs.has(slug)) continue;
  seenSlugs.add(slug);

  const brand = sanitizeName(inferBrand(item, name), "Khac");
  const series = sanitizeName(getSeriesName(item, brand, name), "Khac Series");
  const colors = extractColors(item);

  const bNorm = normToken(brand);
  const aliases = new Set([slug, normToken(name)]);
  if (bNorm && slug.startsWith(bNorm + "-")) aliases.add(slug.slice(bNorm.length + 1));
  const nameNorm = normToken(name);
  if (bNorm && nameNorm.startsWith(bNorm + "-")) aliases.add(nameNorm.slice(bNorm.length + 1));

  const prod = { slug, name, brand, series, colors, aliases: Array.from(aliases).filter((a) => a.length >= 2) };
  products.push(prod);

  const sKey = `${normToken(brand)}/${normToken(series)}`;
  if (!seriesMap.has(sKey)) seriesMap.set(sKey, { brand, series, products: [] });
  seriesMap.get(sKey).products.push(prod);
  brandCounts.set(brand, (brandCounts.get(brand) || 0) + 1);
}

// 2) Neu co --organize: tao dung cay assets\images\products\<Hang>\<Ten Series> & don thu muc con rong cu
fs.mkdirSync(OUT_ROOT, { recursive: true });
let createdSeries = 0;
let removedEmptyOld = 0;

if (DO_ORGANIZE) {
  for (const info of seriesMap.values()) {
    const sDir = path.join(OUT_ROOT, info.brand, info.series);
    keepDirs.add(path.resolve(path.join(OUT_ROOT, info.brand)).toLowerCase());
    keepDirs.add(path.resolve(sDir).toLowerCase());
    if (!fs.existsSync(sDir)) {
      fs.mkdirSync(sDir, { recursive: true });
      createdSeries++;
    }
  }
  removedEmptyOld = removeEmptyNonTargetDirs(OUT_ROOT, keepDirs);

  // Xuat CSV huong dan dat ten file chinh xac cho tung may & tung mau
  const csvRows = [
    ["STT", "Hang", "Series", "Ten may", "Slug", "Mau sac", "Thu muc tha anh", "Ten file goi y"].map(csvEsc).join(",")
  ];
  let idx = 0;
  for (const p of products) {
    const folderRel = `assets/images/products/${p.brand}/${p.series}`;
    if (p.colors.length) {
      for (const c of p.colors) {
        idx++;
        const hint = `${p.slug}-${normToken(c)}.jpg`;
        csvRows.push([idx, p.brand, p.series, p.name, p.slug, c, folderRel, hint].map(csvEsc).join(","));
      }
    } else {
      idx++;
      csvRows.push([idx, p.brand, p.series, p.name, p.slug, "(chua khai bao)", folderRel, `${p.slug}-den.jpg`].map(csvEsc).join(","));
    }
  }
  fs.writeFileSync(OUT_CSV, "\uFEFF" + csvRows.join("\r\n") + "\r\n", "utf8");

  const guide = [
    "HUONG DAN THEM ANH MAU SAC THEO SERIES (WEB-TT)",
    "==============================================",
    "Cau truc: D:\\WEB-TT\\assets\\images\\products\\<Hang>\\<Ten Series>\\<file-anh>",
    "",
    "1. Anh rieng cho tung may: dat ten theo dang  <ten-may>-<mau>.jpg (.webp/.png/.avif)",
    "   Vi du trong Google\\Pixel 9 Series:",
    "     - pixel-9-pro-obsidian.webp",
    "     - pixel-9-pro-xl-porcelain.jpg",
    "   Vi du trong Apple\\iPhone 18 Series:",
    "     - iphone-18-pro-den.jpg",
    "     - iphone-18-pro-max-do.jpg",
    "     - iphone-18-pro-bang-thanh.jpg",
    "",
    "2. Anh dung chung cho ca Series: dat chi ten mau (vd: den.jpg hoac series-den.jpg).",
    "   Neu co anh rieng cho may cu the, anh rieng se luon duoc uu tien.",
    "",
    "3. Tra cuu nhanh thu muc & ten file goi y trong file: _DANH-SACH-FILE-MAU.csv",
    "",
    "4. Sau khi them anh xong, chay lenh cap nhat va deploy:",
    '   cd D:\\WEB-TT; node scripts/sync-colors.mjs; git add -A; git commit -m "chore(colors): sync series images"; git push origin main; npx vercel --prod --yes'
  ].join("\r\n") + "\r\n";
  fs.writeFileSync(OUT_GUIDE, guide, "utf8");

  console.log(`[OK] Da tao/giu ${seriesMap.size} thu muc Series (tao moi: ${createdSeries}, don rong cu: ${removedEmptyOld}).`);
  console.log(`[OK] Bang tra cuu ten file: ${OUT_CSV}`);
}

// 3) Tao danh sach alias sap xep dai -> ngan (tranh nham Pro voi Pro Max / Pixel 9 voi Pixel 9 Pro XL)
const aliasTable = [];
for (const p of products) {
  for (const a of p.aliases) {
    aliasTable.push({ alias: a, product: p, len: a.length });
  }
}
aliasTable.sort((a, b) => b.len - a.len);

// 4) Quet toan bo anh trong assets/images/products va map vao product-colors.json
const imageFiles = collectImages(OUT_ROOT);
const bestMatch = new Map(); // `${slug}::${colorName}` -> { slug, color, url, score, size }
const unmatched = [];

function recordCandidate(slug, color, absPath, baseNorm, score) {
  const key = `${slug}::${normToken(color)}`;
  const size = fs.statSync(absPath).size;
  const prev = bestMatch.get(key);
  if (!prev || score > prev.score || (score === prev.score && size > prev.size)) {
    bestMatch.set(key, { slug, color, url: toWebUrl(absPath), score, size });
  }
}

for (const absPath of imageFiles) {
  const fileName = path.basename(absPath);
  const baseRaw = path.parse(fileName).name;
  const baseNorm = normToken(baseRaw);

  // Bo qua anh thumbnail nho 200x200
  if (/(?:^|-)200x200(?:$|-)/.test(baseNorm)) continue;

  // Bo qua cac slide tinh nang scraped (co dang -2-6392461429... dai >=10 so)
  const isFeatureSlide = /-(?:[2-9]|1\d)-\d{8,}/.test(baseNorm);

  let score = isFeatureSlide ? 20 : 100;
  if (/(?:^|-)(thumb|color|mau)(?:$|-)/.test(baseNorm)) score += 20;

  // Tim model dai nhat khop trong ten file
  let hit = null;
  for (const row of aliasTable) {
    const rx = new RegExp(`(?:^|-)${escRx(row.alias)}(?:$|-)`);
    if (rx.test(baseNorm)) {
      hit = row;
      break;
    }
  }

  if (hit) {
    const rx = new RegExp(`(?:^|-)${escRx(hit.alias)}(?:$|-)`);
    const rem = baseNorm.replace(rx, "-").replace(/-+/g, "-").replace(/^-+|-+$/g, "");
    const color = pickColorLabel(rem, hit.product.colors);
    if (color) {
      recordCandidate(hit.product.slug, color, absPath, baseNorm, score);
      continue;
    }
    unmatched.push(`${path.relative(OUT_ROOT, absPath)} (khop may "${hit.product.name}" nhung chua nhan ra mau)`);
    continue;
  }

  // Fallback: file dat thang trong thu muc Series chi ghi ten mau (vd: den.jpg / series-den.jpg)
  const relDir = path.relative(OUT_ROOT, path.dirname(absPath)).split(path.sep);
  if (relDir.length >= 2) {
    const folderKey = `${normToken(relDir[0])}/${normToken(relDir[1])}`;
    const sInfo = seriesMap.get(folderKey);
    if (sInfo) {
      const color = pickColorLabel(baseNorm, []);
      if (color) {
        let applied = 0;
        const cCanon = detectCanonFromToken(normToken(color));
        for (const p of sInfo.products) {
          const matchedColor = p.colors.find((pc) => {
            const nc = normToken(pc);
            return nc === normToken(color) || (cCanon && detectCanonFromToken(nc) === cCanon);
          });
          if (matchedColor || p.colors.length === 0) {
            recordCandidate(p.slug, matchedColor || color, absPath, baseNorm, 10);
            applied++;
          }
        }
        if (applied > 0) continue;
      }
    }
  }

  unmatched.push(path.relative(OUT_ROOT, absPath));
}

const outMap = {};
for (const m of bestMatch.values()) {
  if (!outMap[m.slug]) outMap[m.slug] = {};
  outMap[m.slug][m.color] = m.url;
}

fs.mkdirSync(path.dirname(OUT_JSON), { recursive: true });
fs.writeFileSync(OUT_JSON, JSON.stringify(outMap, null, 2) + "\n", "utf8");

const matchedModels = Object.keys(outMap);
console.log(`[OK] Da quet ${imageFiles.length} anh -> cap nhat data/product-colors.json (${matchedModels.length} may co anh mau):`);
for (const slug of matchedModels.sort()) {
  console.log(`  - ${slug}: [${Object.keys(outMap[slug]).join(", ")}]`);
}
if (unmatched.length) {
  console.log(`[LUU Y] ${unmatched.length} file chua khop tu dong:`);
  for (const u of unmatched.slice(0, 20)) console.log(`  ? ${u}`);
  if (unmatched.length > 20) console.log(`  ... va ${unmatched.length - 20} file khac`);
}