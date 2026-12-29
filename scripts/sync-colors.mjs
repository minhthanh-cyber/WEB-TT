import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PRODUCTS_FILE = path.join(ROOT, "data", "products.json");
const OUT_ROOT = path.join(ROOT, "assets", "images", "products");
const OUT_JSON = path.join(ROOT, "data", "product-colors.json");
const MANUAL_MAP_FILE = path.join(OUT_ROOT, "_MANUAL-MAP.json");
const APPLE_REPORT_CSV = path.join(OUT_ROOT, "_DANH-SACH-APPLE-CAN-THEM.csv");
const IMG_EXT = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);

const COLOR_DICT = [
  { keys: ["titan-sa-mac", "desert-titanium", "sa-mac", "desert"], canon: "Titan Sa Mạc" },
  { keys: ["titan-tu-nhien", "natural-titanium", "tu-nhien", "natural"], canon: "Titan Tự Nhiên" },
  { keys: ["titan-trang", "white-titanium"], canon: "Titan Trắng" },
  { keys: ["titan-den", "black-titanium"], canon: "Titan Đen" },
  { keys: ["titan-xanh", "blue-titanium"], canon: "Titan Xanh" },
  { keys: ["xanh-bang-thanh", "bang-thanh", "ice-blue", "xanh-bang", "glacier", "mist-blue", "sky-blue", "xanh-troi", "xanh-nhat", "xanh-da-troi-nhat"], canon: "Băng thanh" },
  { keys: ["xanh-mong-ket", "mong-ket", "xanh-la", "xanh-reu", "xanh-ngoc", "wintergreen", "mint", "sage", "emerald", "jade", "teal", "alpine-green", "hazel", "green"], canon: "Xanh lá" },
  { keys: ["xanh-luu-ly", "luu-ly", "xanh-duong", "xanh-lam", "xanh-da", "ultramarine", "pacific-blue", "sierra-blue", "deep-blue", "navy", "cobalt", "xanh-dam", "xanh-bien", "xanh-da-troi", "blue"], canon: "Xanh dương" },
  { keys: ["rose-quartz", "sakura", "peony", "blush", "hong", "pink", "rose"], canon: "Hồng" },
  { keys: ["burgundy", "do-ruou", "do-do", "do-man", "wine", "crimson", "maroon", "do", "red"], canon: "Đỏ" },
  { keys: ["cosmic-orange", "cam-vu-tru", "orange", "cam", "coral", "peach"], canon: "Cam" },
  { keys: ["light-gold", "vang-nhat", "vang-cat", "lemongrass", "champagne", "vang-dong", "vang", "gold", "yellow", "amber", "bronze", "copper"], canon: "Vàng" },
  { keys: ["tim-oai-huong", "oai-huong", "lavender", "violet", "purple", "iris", "indigo", "tim"], canon: "Tím" },
  { keys: ["troi-dem", "night-sky", "den-nham", "den-vu-tru", "obsidian", "midnight", "graphite", "space-black", "jet-black", "phantom-black", "matte-black", "den", "black"], canon: "Đen" },
  { keys: ["cloud-white", "porcelain", "starlight", "trang-su", "trang-may", "kem", "cream", "pearl", "ivory", "trang", "white"], canon: "Trắng" },
  { keys: ["bac-anh-sao", "moonstone", "silver", "sliver", "bac", "chrome", "platinum"], canon: "Bạc" },
  { keys: ["xam-khong-gian", "space-gray", "space-grey", "slate", "charcoal", "gray", "grey", "xam", "titan-xam"], canon: "Xám" },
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
    .replace(/(^|[^a-z0-9])ipone(?=$|[^a-z0-9])/gi, "$1iphone")
    .replace(/(^|[^a-z0-9])ip-?(\d{1,2}[a-z]?)(?=$|[^a-z0-9])/gi, "$1iphone-$2")
    .replace(/(^|[^a-z0-9])iphone(\d{1,2}[a-z]?)/gi, "$1iphone-$2")
    .replace(/(\d{1,2})(pro|air|plus|mini|max|ultra|fold)\b/gi, "$1-$2")
    .replace(/pro[\s\-_]*max/gi, "pro-max")
    .replace(/pro[\s\-_]*xl/gi, "pro-xl")
    .replace(/pro[\s\-_]*fold/gi, "pro-fold")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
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
      const lbl = v.name || v.label || v.title || v.color_name || v.colorName || v.color || v.ten;
      if (lbl && typeof lbl === "string") pushVal(lbl);
    }
  };
  pushVal(item.colors);
  pushVal(item.color_options);
  pushVal(item.colorOptions);
  pushVal(item.color_list);
  pushVal(item.colours);
  pushVal(item.mau_sac);
  pushVal(item.mau);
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
      if (/^(thumb|thumbnail|color|mau|anh|hero|front|back|side|series|all|chung|chinh|hang|full|new|chup|goc|img|image|photo)$/.test(t)) return false;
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

  // 1) Khop chinh xac ten mau tren web
  for (const pc of productColors) {
    const npc = normToken(pc);
    if (!npc) continue;
    const rx = new RegExp(`(?:^|-)${escRx(npc)}(?:$|-)`);
    if (rx.test(cleaned)) return pc;
  }

  // 2) Neu file ghi dung "-xanh" (khong phai xanh-la), tim mau nhom Xanh duong / Bang thanh (loai tru Xanh la)
  if (cleaned === "xanh") {
    const blueFamily = productColors.filter((pc) => {
      const c = detectCanonFromToken(normToken(pc));
      return c === "Xanh dương" || c === "Băng thanh";
    });
    if (blueFamily.length === 1) return blueFamily[0];
    const exactBlue = blueFamily.find((pc) => detectCanonFromToken(normToken(pc)) === "Xanh dương");
    if (exactBlue) return exactBlue;
    const iceBlue = blueFamily.find((pc) => detectCanonFromToken(normToken(pc)) === "Băng thanh");
    if (iceBlue) return iceBlue;
  }

  // 3) Khop theo tu dien chuan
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

for (const item of list) {
  if (!item || typeof item !== "object") continue;
  const name = String(item.name || item.title || item.model || item.product_name || "").trim();
  if (!name) continue;
  const rawSlug = String(item.slug || "").trim() || name;
  const slug = stripAccents(rawSlug).replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  if (!slug || seenSlugs.has(slug)) continue;
  seenSlugs.add(slug);

  const brand = inferBrand(item, name);
  const colors = extractColors(item);
  const bNorm = normToken(brand);
  const aliases = new Set([slug, normToken(rawSlug), normToken(name)]);
  for (const base of [slug, normToken(name)]) {
    if (bNorm && base.startsWith(bNorm + "-")) aliases.add(base.slice(bNorm.length + 1));
    if (/-5g$/.test(base)) aliases.add(base.replace(/-5g$/, ""));
  }
  products.push({ slug, name, brand, colors, aliases: Array.from(aliases).filter((a) => a.length >= 2) });
}

const hasIpAir = products.find((p) => p.aliases.includes("iphone-air"));
const hasIp17Air = products.find((p) => p.aliases.includes("iphone-17-air"));
if (hasIpAir && !hasIp17Air) hasIpAir.aliases.push("iphone-17-air");
if (hasIp17Air && !hasIpAir) hasIp17Air.aliases.push("iphone-air");

const aliasTable = [];
for (const p of products) {
  for (const a of p.aliases) {
    aliasTable.push({ alias: a, product: p, len: a.length });
  }
}
aliasTable.sort((a, b) => b.len - a.len);

function findProductByHint(slugHint) {
  const nh = normToken(slugHint);
  return products.find((p) => p.slug === nh || p.aliases.includes(nh)) || null;
}

fs.mkdirSync(OUT_ROOT, { recursive: true });
if (!fs.existsSync(MANUAL_MAP_FILE)) {
  fs.writeFileSync(
    MANUAL_MAP_FILE,
    JSON.stringify({
      "_huong_dan": "Them tay file chua nhan ra: \"Apple/ten-file.jpg\": { \"slug\": \"iphone-air\", \"color\": \"Vàng\" }"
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

const imageFiles = collectImages(OUT_ROOT);
const bestMatch = new Map();
const unmatched = [];

function recordCandidate(slug, color, absPath, score) {
  const key = `${slug}::${normToken(color)}`;
  const size = fs.statSync(absPath).size;
  const prev = bestMatch.get(key);
  if (!prev || score > prev.score || (score === prev.score && size > prev.size)) {
    bestMatch.set(key, { slug, color, url: toWebUrl(absPath), file: path.relative(OUT_ROOT, absPath).split(path.sep).join("/"), score, size });
  }
}

for (const absPath of imageFiles) {
  const relPosix = path.relative(OUT_ROOT, absPath).split(path.sep).join("/");
  const fileName = path.basename(absPath);
  const baseRaw = path.parse(fileName).name;
  const baseNorm = normToken(baseRaw);

  if (/(?:^|-)200x200(?:$|-)/.test(baseNorm)) continue;

  const mEntry = manualMap[relPosix] || manualMap[fileName];
  if (mEntry && typeof mEntry === "object" && mEntry.slug && mEntry.color) {
    const mp = findProductByHint(mEntry.slug);
    recordCandidate(mp ? mp.slug : normToken(mEntry.slug), String(mEntry.color).trim(), absPath, 200);
    continue;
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
    unmatched.push(`${relPosix} --> khop may "${hit.product.name}" (${hit.product.slug}) nhung thieu/khong ro mau`);
    continue;
  }

  let hint = "";
  if (/duo|fold/i.test(baseNorm)) {
    const foldCands = products.filter((p) => /apple/i.test(p.brand) && /duo|fold/i.test(p.slug + " " + p.name)).map((p) => p.slug);
    if (foldCands.length) hint = ` | goi y slug co trong web: ${foldCands.join(", ")}`;
  }
  unmatched.push(`${relPosix} --> chua thay may nao khop trong data/products.json${hint}`);
}

const outMap = {};
for (const m of bestMatch.values()) {
  if (!outMap[m.slug]) outMap[m.slug] = {};
  outMap[m.slug][m.color] = m.url;
}
fs.mkdirSync(path.dirname(OUT_JSON), { recursive: true });
fs.writeFileSync(OUT_JSON, JSON.stringify(outMap, null, 2) + "\n", "utf8");

const appleProducts = products.filter((x) => /apple/i.test(x.brand) || /iphone/i.test(x.name));
const appleRows = [
  ["Ten may Apple", "Slug", "Mau tren web (products.json)", "Trang thai anh", "File anh"].map(csvEsc).join(",")
];

console.log(`\n=== BAO CAO MAU SAC IPHONE (${appleProducts.length} may trong products.json) ===`);
for (const p of appleProducts) {
  const matched = outMap[p.slug] || {};
  const matchedKeys = Object.keys(matched);
  const missingColors = [];
  for (const c of p.colors) {
    const cCanon = detectCanonFromToken(normToken(c));
    const hasHit = matchedKeys.some((k) => {
      const kCanon = detectCanonFromToken(normToken(k));
      return normToken(k) === normToken(c) || (cCanon && kCanon === cCanon) || (cCanon === "Băng thanh" && kCanon === "Xanh dương") || (cCanon === "Xanh dương" && kCanon === "Băng thanh");
    });
    if (!hasHit) missingColors.push(c);
    appleRows.push([p.name, p.slug, c, hasHit ? "DA CO" : "THIEU ANH", hasHit ? "ok" : `${p.slug}-${normToken(c)}.jpg`].map(csvEsc).join(","));
  }
  if (!p.colors.length) {
    appleRows.push([p.name, p.slug, "(chua khai bao colors)", matchedKeys.length ? "CO ANH" : "CHUA CO", matchedKeys.join(" | ")].map(csvEsc).join(","));
  }
  if (matchedKeys.length || p.colors.length) {
    console.log(`- ${p.name} [${p.slug}]`);
    console.log(`    Web khai bao (${p.colors.length}): ${p.colors.join(", ") || "(trong!)"}`);
    console.log(`    Anh da khop  (${matchedKeys.length}): ${matchedKeys.join(", ") || "(chua co)"}`);
    if (missingColors.length) console.log(`    Thieu anh    (${missingColors.length}): ${missingColors.join(", ")}`);
  }
}

fs.writeFileSync(APPLE_REPORT_CSV, "\uFEFF" + appleRows.join("\r\n") + "\r\n", "utf8");

if (unmatched.length) {
  console.log(`\n=== FILE CHUA KHOP TU DONG (${unmatched.length} file) ===`);
  for (const u of unmatched) console.log(`  ? ${u}`);
} else {
  console.log("\n[OK] 100% file anh trong thu muc da khop dung may & mau!");
}
console.log(`\n[OK] Da cap nhat data/product-colors.json (${Object.keys(outMap).length} may co anh).`);
console.log(`[OK] Bang chi tiet: ${APPLE_REPORT_CSV}`);