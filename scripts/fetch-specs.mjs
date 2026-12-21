import fs from "node:fs";
import path from "node:path";
import readline from "node:readline";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const RAW_DIR = path.join(ROOT, "_raw_specs");

const brandArg = String(process.argv[2] || "").trim().toLowerCase();
if (!brandArg || !/^[a-z0-9-]+$/.test(brandArg)) {
  console.error("Cách dùng: node scripts/fetch-specs.mjs <brand>  (ví dụ: node scripts/fetch-specs.mjs samsung)");
  process.exit(1);
}

const URLS_PATH = path.join(RAW_DIR, `urls-${brandArg}.txt`);
const OUTPUT_PATH = path.join(RAW_DIR, `raw-${brandArg}.json`);
const ERRORS_PATH = path.join(RAW_DIR, `errors-${brandArg}.txt`);

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const randomDelay = (minMs = 2500, maxMs = 4000) =>
  Math.floor(minMs + Math.random() * (maxMs - minMs));

function promptUserDecision(message) {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });
  return new Promise((resolve) => {
    rl.question(message, (answer) => {
      rl.close();
      resolve(String(answer || "").trim().toLowerCase());
    });
  });
}

function logError(url, reason) {
  const line = `[${new Date().toISOString()}] ${url} | ${String(reason).replace(/\r?\n/g, " ")}`;
  fs.mkdirSync(RAW_DIR, { recursive: true });
  fs.appendFileSync(ERRORS_PATH, line + "\n", "utf8");
  console.warn("  [ERROR]", line);
}

function loadExistingResults() {
  if (!fs.existsSync(OUTPUT_PATH)) return [];
  try {
    const parsed = JSON.parse(fs.readFileSync(OUTPUT_PATH, "utf8"));
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    console.warn(`[WARN] Không đọc được ${OUTPUT_PATH}, bắt đầu danh sách mới: ${err.message}`);
    return [];
  }
}

function saveResults(results) {
  fs.mkdirSync(RAW_DIR, { recursive: true });
  const tmpPath = OUTPUT_PATH + ".tmp";
  fs.writeFileSync(tmpPath, JSON.stringify(results, null, 2) + "\n", "utf8");
  fs.renameSync(tmpPath, OUTPUT_PATH);
}

async function main() {
  if (!fs.existsSync(URLS_PATH)) {
    console.error(`Không tìm thấy tệp URL: ${URLS_PATH}`);
    console.error(`Hãy tạo tệp này và dán mỗi URL sản phẩm trên 1 dòng.`);
    process.exit(1);
  }

  const urls = fs
    .readFileSync(URLS_PATH, "utf8")
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith("#"));

  if (urls.length === 0) {
    console.log(`[INFO] Không có URL nào trong ${URLS_PATH}.`);
    return;
  }

  let chromium;
  try {
    const pw = await import("playwright");
    chromium = pw.chromium;
  } catch (err) {
    console.error("Chưa cài đặt Playwright. Chạy 2 lệnh sau để cài:");
    console.error("  npm install --save-dev playwright");
    console.error("  npx playwright install chromium");
    process.exit(1);
  }

  const results = loadExistingResults();
  const doneUrls = new Set(results.map((item) => String(item.url || "").trim()));
  const pending = urls.filter((url) => !doneUrls.has(url));

  console.log(`[INFO] Hãng: ${brandArg} | Tổng URL: ${urls.length} | Đã lấy: ${doneUrls.size} | Cần lấy: ${pending.length}`);
  if (pending.length === 0) {
    console.log("[OK] Tất cả URL đã được lấy trước đó.");
    return;
  }

  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext({
    viewport: { width: 1366, height: 860 },
    locale: "vi-VN",
  });
  const page = await context.newPage();
  page.setDefaultTimeout(20000);

  const expandPatterns = [
    "Xem thêm cấu hình chi tiết",
    "Xem cấu hình chi tiết",
    "Thông số kỹ thuật",
    "Xem thêm",
  ];

  for (let i = 0; i < pending.length; i++) {
    const url = pending[i];
    console.log(`[${i + 1}/${pending.length}] Đang mở: ${url}`);

    try {
      await page.goto(url, { waitUntil: "domcontentloaded", timeout: 30000 });
      await sleep(1400);

      // Chỉ coi là trang thử thách khi title/nội dung chính thực sự là trang chặn & thiếu nội dung sản phẩm
      // KHÔNG coi là bị chặn chỉ vì form bình luận/đặt hàng có script hoặc iframe reCAPTCHA ẩn
      const detectRealChallenge = () =>
        page.evaluate(() => {
          const title = (document.title || "").trim();
          const bodyText = (document.body?.innerText || "").trim();
          const h1Text = (document.querySelector("h1")?.innerText || "").trim();
          const lowTitle = title.toLowerCase();
          const lowHead = bodyText.slice(0, 1200).toLowerCase();

          const titleIsChallenge =
            /just a moment|checking your browser|attention required|verify you are human|access denied|ddos-guard/i.test(
              lowTitle,
            );
          const bodyIsChallenge =
            /just a moment|checking your browser|verify you are human|xác minh bạn là con người|attention required|enable javascript and cookies to continue/i.test(
              lowHead,
            );
          const lacksProductContent = !h1Text || bodyText.length < 700;

          return {
            blocked: titleIsChallenge || (bodyIsChallenge && lacksProductContent),
            title,
            bodyLen: bodyText.length,
          };
        });

      let check = await detectRealChallenge();
      if (check.blocked) {
        console.warn(`\n  [PAUSED] Phát hiện trang xác minh/chặn tại: ${url}`);
        console.warn(`           Title: "${check.title}" (${check.bodyLen} ký tự)`);
        const ans = await promptUserDecision(
          '  >>> Hãy tự hoàn tất xác minh trên cửa sổ Chromium, sau đó nhấn Enter để tiếp tục (hoặc gõ "s" + Enter để bỏ qua URL này): ',
        );
        if (ans === "s") {
          logError(url, "Skipped by user during verification challenge");
          await sleep(randomDelay(1000, 1800));
          continue;
        }
        await sleep(1200);
        check = await detectRealChallenge();
        if (check.blocked) {
          logError(url, `Still blocked after manual confirmation: title="${check.title}"`);
          continue;
        }
      }

      // Thử tìm và bấm các nút mở rộng bảng thông số kỹ thuật
      for (const label of expandPatterns) {
        try {
          const btn = page.getByRole("button", { name: label, exact: false }).first();
          if ((await btn.count()) > 0 && (await btn.isVisible())) {
            await btn.scrollIntoViewIfNeeded();
            await btn.click({ timeout: 3500 });
            await sleep(900);
          } else {
            const linkBtn = page.getByText(label, { exact: false }).first();
            if ((await linkBtn.count()) > 0 && (await linkBtn.isVisible())) {
              const tag = await linkBtn.evaluate((el) => el.tagName.toLowerCase()).catch(() => "");
              if (["a", "button", "span", "div"].includes(tag)) {
                await linkBtn.scrollIntoViewIfNeeded();
                await linkBtn.click({ timeout: 3500 });
                await sleep(900);
              }
            }
          }
        } catch (_) {
          // Bỏ qua nếu nút không bấm được
        }
      }

      await sleep(600);

      const extracted = await page.evaluate(() => {
        const title =
          document.querySelector("h1")?.innerText?.trim() ||
          document.title?.trim() ||
          "";

        const selectors = [
          ".parameter",
          ".specification-item",
          ".box-specifi",
          ".popup-modal-spec",
          ".modal-content",
          '[class*="spec"]',
          '[id*="spec"]',
          '[class*="thong-so"]',
          '[class*="config"]',
          "table",
        ];

        const chunks = [];
        const seen = new Set();
        for (const sel of selectors) {
          document.querySelectorAll(sel).forEach((el) => {
            const text = (el.innerText || "").trim();
            if (text.length >= 60 && text.length <= 25000 && !seen.has(text)) {
              seen.add(text);
              chunks.push(text);
            }
          });
        }

        const rawSpecsText =
          chunks.length > 0
            ? chunks.join("\n\n---\n\n")
            : (document.body?.innerText || "").trim();

        return { title, rawSpecsText };
      });

      const shortTitle = (extracted.title || "(không có title)").slice(0, 80);
      if (!extracted.rawSpecsText || extracted.rawSpecsText.length < 40) {
        logError(url, `Empty specs content | title="${shortTitle}" | len=${extracted.rawSpecsText?.length || 0}`);
      } else {
        results.push({
          url,
          title: extracted.title,
          rawSpecsText: extracted.rawSpecsText,
          scrapedAt: new Date().toISOString(),
        });
        saveResults(results);
        console.log(`  [SAVED] title="${shortTitle}" | rawSpecsText=${extracted.rawSpecsText.length} ký tự`);
      }
    } catch (err) {
      logError(url, err?.message || String(err));
    }

    if (i < pending.length - 1) {
      const waitMs = randomDelay(2500, 4000);
      console.log(`  [WAIT] ${waitMs}ms...`);
      await sleep(waitMs);
    }
  }

  await browser.close();
  console.log(`[DONE] Đã lưu ${results.length} bản ghi tại ${OUTPUT_PATH}`);
}

main().catch((err) => {
  console.error("[FATAL]", err);
  process.exit(1);
});
