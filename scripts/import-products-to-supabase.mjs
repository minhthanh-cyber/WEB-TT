#!/usr/bin/env node
/**
 * THANH WIND (WEB-TT) — ONE-OFF PRODUCT IMPORTER TO SUPABASE
 *
 * Đọc trực tiếp schema thật của data/products.json (202 sản phẩm) và nạp lên
 * bảng public.products bằng Supabase REST API (PostgREST upsert theo cột id).
 *
 * KHÔNG cần cài npm package bổ sung (dùng Node.js >= 18 built-in fetch).
 *
 * Cách dùng:
 *   1. Kiểm tra trước (không gọi mạng):
 *      node scripts/import-products-to-supabase.mjs --dry-run
 *
 *   2. Nạp thật lên Supabase (PowerShell):
 *      $env:SUPABASE_URL = "https://<project-ref>.supabase.co"
 *      $env:SUPABASE_SERVICE_ROLE_KEY = "<service_role_key_tu_Dashboard>"
 *      node scripts/import-products-to-supabase.mjs
 *
 * Lưu ý bảo mật:
 *   - TUYỆT ĐỐI KHÔNG dán SUPABASE_SERVICE_ROLE_KEY vào mã nguồn client (js/*.js).
 *   - Chỉ chạy script này ở máy local hoặc môi trường CI an toàn.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, "..");
const PRODUCTS_PATH = path.join(ROOT_DIR, "data", "products.json");

const LEGACY_BRANDS = new Set(["huawei", "sony"]);
const LEGACY_IDS = new Set(["pura-80-ultra", "xperia-1-vii"]);
const BATCH_SIZE = 50;

const args = new Set(process.argv.slice(2));
const DRY_RUN = args.has("--dry-run") || args.has("-n");

function isLegacyProduct(p) {
  const brandLower = String(p?.brand || "").trim().toLowerCase();
  const idLower = String(p?.id || "").trim().toLowerCase();
  return LEGACY_BRANDS.has(brandLower) || LEGACY_IDS.has(idLower);
}

function toNullableNumber(val) {
  if (val === null || val === undefined || val === "") return null;
  const num = Number(val);
  return Number.isFinite(num) ? num : null;
}

function toNullableString(val) {
  if (val === null || val === undefined) return null;
  const str = String(val).trim();
  return str.length > 0 ? str : null;
}

function mapProductToRow(p, index) {
  const legacy = isLegacyProduct(p);

  // Giữ trọn các trường phụ trợ trong cột jsonb `meta` để đồng bộ khứ hồi 100%
  const meta = {};
  for (const key of [
    "specsSource",
    "specsUpdatedAt",
    "canonicalKey",
    "canonicalSource",
    "releaseYear",
    "isNew2026",
    "note",
    "verifiedNote",
  ]) {
    if (p[key] !== undefined) {
      meta[key] = p[key];
    }
  }

  return {
    id: String(p.id).trim(),
    name: String(p.name || "").trim(),
    brand: String(p.brand || "").trim(),
    series: toNullableString(p.series),
    badge: toNullableString(p.badge),
    image: toNullableString(p.image),
    highlights: Array.isArray(p.highlights) ? p.highlights : [],
    variants: Array.isArray(p.variants) ? p.variants : [],
    specs: p.specs && typeof p.specs === "object" && !Array.isArray(p.specs) ? p.specs : {},
    colors: Array.isArray(p.colors) ? p.colors : [],
    rating: toNullableNumber(p.rating),
    sold: toNullableString(p.sold),
    price_source: toNullableString(p.priceSource),
    variant_type: toNullableString(p.variantType),
    variant_label: toNullableString(p.variantLabel),
    release_date: toNullableString(p.releaseDate),
    meta,
    is_published: !legacy,
    is_legacy: legacy,
    sort_order: index,
  };
}

function chunk(arr, size) {
  const out = [];
  for (let i = 0; i < arr.length; i += size) {
    out.push(arr.slice(i, i + size));
  }
  return out;
}

async function main() {
  if (!fs.existsSync(PRODUCTS_PATH)) {
    console.error(`[ERROR] Không tìm thấy file: ${PRODUCTS_PATH}`);
    process.exit(1);
  }

  const rawText = fs.readFileSync(PRODUCTS_PATH, "utf8");
  const products = JSON.parse(rawText);
  if (!Array.isArray(products)) {
    console.error("[ERROR] data/products.json phải là một mảng JSON.");
    process.exit(1);
  }

  // Kiểm tra trùng ID trước khi nạp
  const seenIds = new Set();
  const duplicateIds = [];
  for (const p of products) {
    const id = String(p?.id || "").trim();
    if (!id) {
      console.error("[ERROR] Phát hiện sản phẩm thiếu trường id:", p?.name);
      process.exit(1);
    }
    if (seenIds.has(id)) duplicateIds.push(id);
    seenIds.add(id);
  }
  if (duplicateIds.length > 0) {
    console.error("[ERROR] Phát hiện ID trùng lặp:", duplicateIds);
    process.exit(1);
  }

  const rows = products.map((p, idx) => mapProductToRow(p, idx));
  const publishedRows = rows.filter((r) => r.is_published);
  const legacyRows = rows.filter((r) => r.is_legacy);

  const brandCounts = {};
  for (const r of rows) {
    brandCounts[r.brand] = (brandCounts[r.brand] || 0) + 1;
  }

  console.log("=== THỐNG KÊ DỮ LIỆU CHUẨN BỊ NẠP ===");
  console.log(`Tổng số sản phẩm : ${rows.length}`);
  console.log(`Đang hiển thị    : ${publishedRows.length}`);
  console.log(`Ẩn (legacy)      : ${legacyRows.length}`);
  if (legacyRows.length > 0) {
    console.log(
      "Danh sách legacy :",
      legacyRows.map((r) => `${r.id} (${r.brand})`).join(", "),
    );
  }
  console.log("Phân bố theo hãng:", brandCounts);

  if (DRY_RUN) {
    console.log("\n[DRY-RUN] Không gửi request lên Supabase.");
    console.log("[DRY-RUN] Mẫu bản ghi đầu tiên:");
    const sample = { ...rows[0] };
    sample.specs = `{${Object.keys(sample.specs).join(", ")}}`;
    console.log(JSON.stringify(sample, null, 2));
    return;
  }

  const supabaseUrl = String(process.env.SUPABASE_URL || "").trim().replace(/\/+$/, "");
  const serviceRoleKey = String(process.env.SUPABASE_SERVICE_ROLE_KEY || "").trim();

  if (!supabaseUrl || !serviceRoleKey) {
    console.error(
      "\n[ERROR] Thiếu biến môi trường SUPABASE_URL hoặc SUPABASE_SERVICE_ROLE_KEY.\n" +
        "Chạy thử trước bằng cờ --dry-run, hoặc set biến môi trường rồi chạy lại:\n" +
        '  $env:SUPABASE_URL = "https://<project-ref>.supabase.co"\n' +
        '  $env:SUPABASE_SERVICE_ROLE_KEY = "<service_role_key>"\n' +
        "  node scripts/import-products-to-supabase.mjs",
    );
    process.exit(1);
  }

  if (!/^https:\/\/[a-z0-9-]+\.supabase\.co$/i.test(supabaseUrl)) {
    console.warn("[WARN] SUPABASE_URL không theo định dạng chuẩn https://<ref>.supabase.co:", supabaseUrl);
  }

  const endpoint = `${supabaseUrl}/rest/v1/products?on_conflict=id`;
  const batches = chunk(rows, BATCH_SIZE);

  console.log(`\nBắt đầu upsert ${rows.length} sản phẩm thành ${batches.length} lô (${BATCH_SIZE}/lô)...`);

  let done = 0;
  for (let i = 0; i < batches.length; i += 1) {
    const batch = batches[i];
    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        apikey: serviceRoleKey,
        Authorization: `Bearer ${serviceRoleKey}`,
        "Content-Type": "application/json",
        Prefer: "resolution=merge-duplicates,return=minimal",
      },
      body: JSON.stringify(batch),
    });

    if (!res.ok) {
      const body = await res.text();
      console.error(`[ERROR] Lô ${i + 1}/${batches.length} thất bại (HTTP ${res.status}):\n${body}`);
      process.exit(1);
    }

    done += batch.length;
    console.log(`[OK] Lô ${i + 1}/${batches.length}: đã nạp ${done}/${rows.length} sản phẩm`);
  }

  console.log("\n[DONE] Hoàn tất nạp toàn bộ sản phẩm vào public.products!");
}

main().catch((err) => {
  console.error("[FATAL]", err);
  process.exit(1);
});
