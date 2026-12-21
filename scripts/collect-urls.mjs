import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const RAW_DIR = path.join(ROOT, "_raw_specs");

const CATEGORY_URLS = {
  iphone: "https://www.thegioididong.com/dtdd-apple-iphone",
  samsung: "https://www.thegioididong.com/dtdd-samsung",
  xiaomi: "https://www.thegioididong.com/dtdd-xiaomi",
  oppo: "https://www.thegioididong.com/dtdd-oppo",
  vivo: "https://www.thegioididong.com/dtdd-vivo",
  "honor-tgdd": "https://www.thegioididong.com/dtdd-honor",
  "honor-sonpixel": "https://sonpixel.vn/danh-muc-san-pham/dien-thoai/honor/",
  "honor-hungmobile": "https://hungmobile.vn/dien-thoai/honor",
  oneplus: "https://hungmobile.vn/dien-thoai/oneplus",
  asus: "https://hungmobile.vn/dien-thoai/asus",
  "realme-cn": "https://hungmobile.vn/dien-thoai/realme",
};

const keyArg = String(process.argv[2] || "").trim().toLowerCase();
const customUrlArg = String(process.argv[3] || "").trim();

if (!keyArg || !/^[a-z0-9-]+$/.test(keyArg)) {
  console.error("Cách dùng: node scripts/collect-urls.mjs <key> [customUrl]");
  console.error("Các key có sẵn:", Object.keys(CATEGORY_URLS).join(", "));
  process.exit(1);
}

const targetUrl = customUrlArg || CATEGORY_URLS[keyArg];
if (!targetUrl || !/^https?:\/\//i.test(targetUrl)) {
  console.error(`Không tìm thấy URL danh mục cho key "${keyArg}".`);
  console.error("Các key có sẵn:", Object.keys(CATEGORY_URLS).join(", "));
  process.exit(1);
}

const OUTPUT_PATH = path.join(RAW_DIR, `urls-${keyArg}.txt`);
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function waitForPageStable(page, extraMs = 800) {
  try {
    await page.waitForLoadState("domcontentloaded", { timeout: 15000 });
  } catch {
    // Ignore transient timeout while redirecting
  }
  await sleep(extraMs);
}

async function safeEvaluate(page, fn, maxRetries = 3) {
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      await page.waitForLoadState("domcontentloaded", { timeout: 15000 }).catch(() => {});
      return await page.evaluate(fn);
    } catch (err) {
      const msg = String(err?.message || err);
      const isContextLost = /execution context was destroyed|cannot find context|most likely because of a navigation/i.test(msg);
      if (!isContextLost || attempt === maxRetries) {
        throw err;
      }
      console.warn(`  [RETRY ${attempt}/${maxRetries}] Trang đang chuyển hướng/tải lại, đợi ổn định...`);
      await waitForPageStable(page, 1200);
    }
  }
}

function isProductUrl(rawHref, host) {
  let u;
  try {
    u = new URL(rawHref);
  } catch {
    return null;
  }
  if (!/^https?:$/i.test(u.protocol)) return null;
  u.hash = "";
  const pathname = u.pathname;

  if (host.includes("thegioididong.com")) {
    if (!u.hostname.includes("thegioididong.com")) return null;
    // Product URL pattern: /dtdd/<slug> (not /dtdd-samsung or /dtdd/ or query filter)
    if (/^\/dtdd\/[a-z0-9-]+$/i.test(pathname)) {
      u.search = "";
      return u.toString();
    }
    return null;
  }

  if (host.includes("sonpixel.vn")) {
    if (!u.hostname.includes("sonpixel.vn")) return null;
    if (/^\/san-pham\/[a-z0-9-]+\/?$/i.test(pathname)) {
      u.search = "";
      return u.toString();
    }
    return null;
  }

  if (host.includes("hungmobile.vn")) {
    if (!u.hostname.includes("hungmobile.vn")) return null;
    // Product URL pattern: /dien-thoai/<slug>.html (exclude category root/brand pages)
    if (/^\/dien-thoai\/[a-z0-9-]+\.html$/i.test(pathname)) {
      u.search = "";
      return u.toString();
    }
    return null;
  }

  // Fallback generic filter for custom domains
  if (pathname.length > 8 && !/(danh-muc|category|cart|checkout|account|login|tin-tuc|news)/i.test(pathname)) {
    u.search = "";
    return u.toString();
  }
  return null;
}

async function main() {
  let chromium;
  try {
    const pw = await import("playwright");
    chromium = pw.chromium;
  } catch {
    console.error("Chưa cài đặt Playwright. Chạy 2 lệnh sau để cài:");
    console.error("  npm install --save-dev playwright");
    console.error("  npx playwright install chromium");
    process.exit(1);
  }

  const parsedTarget = new URL(targetUrl);
  const host = parsedTarget.hostname.toLowerCase();

  console.log(`[INFO] Key: ${keyArg}`);
  console.log(`[INFO] Đang mở danh mục: ${targetUrl}`);

  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext({
    viewport: { width: 1366, height: 860 },
    locale: "vi-VN",
  });
  const page = await context.newPage();
  page.setDefaultTimeout(20000);

  try {
    await page.goto(targetUrl, { waitUntil: "domcontentloaded", timeout: 35000 });
    await waitForPageStable(page, 1800);

    // Kiểm tra CAPTCHA / anti-bot thật (KHÔNG tự vượt qua và không báo nhầm reCAPTCHA ẩn trong form)
    const blocked = await safeEvaluate(page, () => {
      const title = (document.title || "").toLowerCase();
      const txt = (document.body?.innerText || "").trim();
      const lowHead = txt.slice(0, 1200).toLowerCase();
      const titleIsChallenge =
        /just a moment|checking your browser|attention required|verify you are human|access denied|ddos-guard/i.test(title);
      const bodyIsChallenge =
        /just a moment|checking your browser|verify you are human|xác minh bạn là con người|attention required/i.test(lowHead);
      return titleIsChallenge || (bodyIsChallenge && txt.length < 700);
    });
    if (blocked) {
      console.error("[BLOCKED] Trang gặp CAPTCHA / kiểm tra chống bot. Hãy tự xác minh trên trình duyệt hoặc thử lại sau.");
      return;
    }

    // Cuộn trang & bấm "Xem thêm" tối đa 15 vòng cho tới khi hiện hết máy
    const moreTexts = ["Xem thêm điện thoại", "Xem thêm sản phẩm", "Xem thêm", "Tải thêm"];
    let staleRounds = 0;
    let prevCount = 0;

    for (let round = 0; round < 15; round++) {
      await safeEvaluate(page, () => window.scrollTo(0, document.body.scrollHeight));
      await waitForPageStable(page, 1200);

      let clicked = false;
      for (const label of moreTexts) {
        try {
          const btn = page
            .locator("a, button, div.view-more, .btn-viewmore")
            .filter({ hasText: new RegExp(label, "i") })
            .first();
          if ((await btn.count()) > 0 && (await btn.isVisible())) {
            await btn.scrollIntoViewIfNeeded();
            await btn.click({ timeout: 3500 });
            clicked = true;
            console.log(`  [ROUND ${round + 1}] Đã bấm "${label}"...`);
            await waitForPageStable(page, 1800);
            break;
          }
        } catch {
          // Bỏ qua nếu nút không tương tác được hoặc trang vừa chuyển hướng
        }
      }

      const curCount = await safeEvaluate(page, () => document.querySelectorAll("a[href]").length);
      if (!clicked && curCount <= prevCount) {
        staleRounds++;
        if (staleRounds >= 2) break;
      } else {
        staleRounds = 0;
      }
      prevCount = curCount;
    }

    const rawHrefs = await safeEvaluate(page, () =>
      Array.from(document.querySelectorAll("a[href]")).map((a) => a.href),
    );

    const unique = new Set();
    for (const href of rawHrefs) {
      const cleaned = isProductUrl(href, host);
      if (cleaned && cleaned !== targetUrl) {
        unique.add(cleaned);
      }
    }

    const urls = [...unique];
    fs.mkdirSync(RAW_DIR, { recursive: true });
    fs.writeFileSync(OUTPUT_PATH, urls.join("\n") + (urls.length ? "\n" : ""), "utf8");

    console.log(`\n[OK] Tổng số link sản phẩm tìm được: ${urls.length}`);
    console.log(`[OK] Đã lưu vào: ${OUTPUT_PATH}`);
    if (urls.length > 0) {
      console.log("\n5 link đầu tiên:");
      urls.slice(0, 5).forEach((u, idx) => console.log(`  ${idx + 1}. ${u}`));
    }
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error("[FATAL]", err);
  process.exit(1);
});
