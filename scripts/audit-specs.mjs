import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const PRODUCTS_PATH = path.join(ROOT, "data", "products.json");
const REPORT_DIR = path.join(ROOT, "_raw_specs");
const REPORT_PATH = path.join(REPORT_DIR, "missing-report.txt");

const SCHEMA = {
  config: ["os", "chipset", "cpu", "gpu", "ram", "storage", "availableStorage", "externalMemory"],
  cameraDisplay: ["screenSize", "displayTech", "resolution", "glassProtection", "rearCamera", "rearVideo", "frontCamera", "frontVideo"],
  battery: ["capacity", "chargingPort", "chargingTech"],
  features: ["sensors", "security", "waterDust", "audio", "special"],
  connectivity: ["network", "sim", "wifi", "bluetooth", "gps", "other"],
  design: ["dimensions", "weight", "materials", "releaseDate", "variantNote"],
};

const isMissing = (val) => {
  const s = String(val ?? "").trim();
  return !s || /^(?:đang cập nhật!?|updating!?|更新中[！!]?)$/i.test(s);
};

const products = JSON.parse(fs.readFileSync(PRODUCTS_PATH, "utf8"));
const brandStats = new Map();
const missingFieldCounts = new Map();
const reportLines = [];

reportLines.push("=== THANH WIND — BAO CAO THONG SO CON THIEU (READ-ONLY) ===");
reportLines.push(`Tong so san pham: ${products.length}`);
reportLines.push("");

for (const p of products) {
  const brand = String(p.brand || "Unknown");
  if (!brandStats.has(brand)) {
    brandStats.set(brand, { total: 0, complete: 0, incomplete: 0 });
  }
  const st = brandStats.get(brand);
  st.total++;

  const missingFields = [];
  for (const [grp, fields] of Object.entries(SCHEMA)) {
    for (const f of fields) {
      const val = p.specs?.[grp]?.[f];
      if (isMissing(val)) {
        const key = `${grp}.${f}`;
        missingFields.push(key);
        missingFieldCounts.set(key, (missingFieldCounts.get(key) || 0) + 1);
      }
    }
  }

  if (missingFields.length === 0) {
    st.complete++;
  } else {
    st.incomplete++;
    reportLines.push(
      `[${brand}] ${p.name} (${p.id}) | thieu ${missingFields.length}/35 truong: ${missingFields.join(", ")}`,
    );
  }
}

console.log("=== THONG KE THONG SO THEO HANG (6 NHOM / 35 TRUONG) ===");
console.log("Hang       | Tong | Du 100% | Thieu");
console.log("-----------+------+---------+------");
for (const [brand, st] of brandStats.entries()) {
  console.log(
    `${brand.padEnd(10)} | ${String(st.total).padStart(4)} | ${String(st.complete).padStart(7)} | ${String(st.incomplete).padStart(5)}`,
  );
}

const topMissing = [...missingFieldCounts.entries()]
  .sort((a, b) => b[1] - a[1])
  .slice(0, 12);

console.log("\n=== TOP TRUONG THIEU NHAT ===");
for (const [k, count] of topMissing) {
  console.log(`- ${k.padEnd(32)}: ${count}/${products.length} may`);
}

fs.mkdirSync(REPORT_DIR, { recursive: true });
fs.writeFileSync(REPORT_PATH, reportLines.join("\n") + "\n", "utf8");
console.log(`\n[OK] Da xuat danh sach chi tiet ra: ${REPORT_PATH}`);
