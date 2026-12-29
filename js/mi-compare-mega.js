(function () {
  "use strict";
  if (window.__TW_MI_COMPARE_MEGA_INIT__) return;
  window.__TW_MI_COMPARE_MEGA_INIT__ = true;

  var BRAND_ORDER = [
    "iPhone", "Samsung", "Xiaomi", "OPPO", "vivo", "realme",
    "HONOR", "OnePlus", "Google Pixel", "ROG Phone", "REDMAGIC",
    "Huawei", "Sony", "Nothing", "Infinix", "TECNO", "Motorola", "Nokia"
  ];

  var COLOR_HEX = {
    "den": "#1f2937", "black": "#1f2937", "obsidian": "#18181b", "midnight": "#1e293b",
    "trang": "#f9fafb", "white": "#f9fafb", "silver": "#e5e7eb", "bac": "#d1d5db",
    "xam": "#6b7280", "gray": "#6b7280", "grey": "#6b7280", "titanium": "#8c8982", "titan": "#8c8982",
    "vang": "#e6c27a", "gold": "#e6c27a", "cam": "#ea580c", "orange": "#ea580c",
    "do": "#991b1b", "red": "#b91c1c", "hong": "#f472b6", "pink": "#f472b6",
    "tim": "#a78bfa", "purple": "#a78bfa", "violet": "#8b5cf6",
    "xanh": "#3b82f6", "blue": "#3b82f6", "navy": "#1e3a8a", "xanh duong": "#2563eb",
    "xanh la": "#22c55e", "green": "#22c55e", "mint": "#6ee7b7", "xanh ngoc": "#14b8a6",
    "nau": "#78350f", "bronze": "#92400e", "kem": "#f5efe0", "beige": "#e7e0d2"
  };

  var PLACEHOLDER_IMG = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 160"><rect x="22" y="10" width="76" height="140" rx="14" fill="#eef0f3" stroke="#d1d5db" stroke-width="2"/><rect x="44" y="18" width="32" height="5" rx="2.5" fill="#cbd5e1"/><circle cx="60" cy="138" r="4" fill="#cbd5e1"/></svg>'
  );

  var SVG_ICONS = {
    grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
    list: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M4 12h16M4 17h10"/></svg>',
    compare: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18"/><path d="M8 7H6a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M16 7h2a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-2"/></svg>',
    chev: '<svg class="tw-cmp-select-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>',
    camRear: '<svg class="tw-cmp-group-icon" viewBox="0 0 40 40" fill="none"><rect x="6" y="6" width="28" height="28" rx="6" fill="#eef0f3" stroke="#1f2937" stroke-width="2.2"/><circle cx="14.5" cy="14.5" r="3.6" fill="#fff" stroke="#1f2937" stroke-width="2"/><circle cx="25.5" cy="14.5" r="3.6" fill="#fff" stroke="#1f2937" stroke-width="2"/><circle cx="14.5" cy="25.5" r="3.6" fill="#fff" stroke="#1f2937" stroke-width="2"/><rect x="23" y="22.5" width="5" height="6.5" rx="2.5" fill="#1f2937"/></svg>',
    camFront: '<svg class="tw-cmp-group-icon" viewBox="0 0 40 40" fill="none"><path d="M8 31V15a8 8 0 0 1 8-8h8a8 8 0 0 1 8 8v16" fill="#e5e7eb" stroke="#1f2937" stroke-width="2.2" stroke-linecap="round"/><circle cx="20" cy="14" r="2.2" fill="#1f2937"/></svg>',
    battery: '<svg class="tw-cmp-group-icon" viewBox="0 0 40 40" fill="none"><rect x="5" y="11" width="26" height="18" rx="3.5" fill="#eef0f3" stroke="#1f2937" stroke-width="2.2"/><path d="M34 16v8" stroke="#1f2937" stroke-width="3" stroke-linecap="round"/><path d="M19.5 14.5l-4.2 6h4.2l-1.5 5 5-6.5h-4.4l.9-4.5z" fill="#1f2937"/></svg>',
    screen: '<svg class="tw-cmp-group-icon" viewBox="0 0 40 40" fill="none"><rect x="10" y="5" width="20" height="30" rx="4.5" fill="#e5e7eb" stroke="#1f2937" stroke-width="2.2"/><circle cx="20" cy="10" r="1.4" fill="#1f2937"/></svg>',
    cpu: '<svg class="tw-cmp-group-icon" viewBox="0 0 40 40" fill="none"><rect x="11" y="11" width="18" height="18" rx="3" fill="#eef0f3" stroke="#1f2937" stroke-width="2.2"/><rect x="16" y="16" width="8" height="8" rx="1.5" stroke="#1f2937" stroke-width="1.8"/><path d="M15 7v4M20 7v4M25 7v4M15 29v4M20 29v4M25 29v4M7 15h4M7 20h4M7 25h4M29 15h4M29 20h4M29 25h4" stroke="#1f2937" stroke-width="2" stroke-linecap="round"/></svg>',
    water: '<svg class="tw-cmp-group-icon" viewBox="0 0 40 40" fill="none"><path d="M20 7v2M7 20a13 11 0 0 1 26 0H7z" fill="#eef0f3" stroke="#1f2937" stroke-width="2.2" stroke-linejoin="round"/><path d="M20 20v9.5a3 3 0 0 1-6 0" stroke="#1f2937" stroke-width="2.2" stroke-linecap="round"/></svg>',
    tag: '<svg class="tw-cmp-group-icon" viewBox="0 0 40 40" fill="none"><path d="M9 10h11l11 11-10 10L10 20V10z" fill="#eef0f3" stroke="#1f2937" stroke-width="2.2" stroke-linejoin="round"/><circle cx="15.5" cy="15.5" r="1.8" fill="#1f2937"/></svg>'
  };

  var state = {
    products: [],
    brands: [],
    loaded: false,
    loading: false,
    loadCallbacks: [],
    megaOpen: false,
    megaBrand: "",
    megaCloseTimer: null,
    megaOpenTimer: null,
    cmpIds: [],
    cmpVarIdx: [0, 0, 0],
    cmpColorIdx: [0, 0, 0],
    cmpDiffOnly: false,
    pickerSlot: -1,
    pickerBrand: "ALL",
    pickerQuery: ""
  };

  function stripAccents(str) {
    var s = String(str || "").toLowerCase();
    try {
      s = s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");
    } catch (e) {}
    return s;
  }

  function normBrand(raw, name) {
    var b = String(raw || "").trim();
    var n = String(name || "").toLowerCase();
    var bl = b.toLowerCase();
    if (bl === "apple" || bl === "iphone" || (!b && n.indexOf("iphone") === 0)) return "iPhone";
    if (bl === "samsung") return "Samsung";
    if (bl === "xiaomi" || bl === "redmi" || bl === "poco") return "Xiaomi";
    if (bl === "oppo") return "OPPO";
    if (bl === "vivo" || bl === "iqoo") return "vivo";
    if (bl === "realme") return "realme";
    if (bl === "honor") return "HONOR";
    if (bl === "oneplus") return "OnePlus";
    if (bl === "google" || bl === "pixel" || bl === "google pixel") return "Google Pixel";
    if (bl === "asus" || bl === "rog" || bl === "rog phone") return "ROG Phone";
    if (bl === "redmagic" || bl === "nubia") return "REDMAGIC";
    if (bl === "huawei") return "Huawei";
    if (bl === "sony") return "Sony";
    if (!b) return "Khác";
    return b;
  }

  function slugify(str) {
    var s = stripAccents(str);
    return s.replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  }

  function parseJsonMaybe(v) {
    if (typeof v !== "string") return v;
    var t = v.trim();
    if (!t || (t.charAt(0) !== "{" && t.charAt(0) !== "[")) return v;
    try { return JSON.parse(t); } catch (e) { return v; }
  }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function fmtPrice(v) {
    if (v === null || v === undefined || v === "") return "Đang cập nhật";
    if (typeof v === "number" && isFinite(v)) {
      if (v <= 0) return "Đang cập nhật";
      return Math.round(v).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".") + "₫";
    }
    var s = String(v).trim();
    if (/^\d{5,}$/.test(s.replace(/[.,\s]/g, ""))) {
      var n = parseInt(s.replace(/\D/g, ""), 10);
      if (n > 0) return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".") + "₫";
    }
    return s || "Đang cập nhật";
  }

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function closestEl(node, sel) {
    var cur = node;
    while (cur && cur.nodeType === 1) {
      var fn = cur.matches || cur.webkitMatchesSelector || cur.msMatchesSelector;
      if (fn) {
        try { if (fn.call(cur, sel)) return cur; } catch (e) {}
      }
      cur = cur.parentElement;
    }
    return null;
  }

  function measureHeader() {
    var h = document.querySelector("header");
    var px = 64;
    if (h) {
      var r = h.getBoundingClientRect();
      if (r && r.height >= 40 && r.height <= 120) px = Math.round(r.height);
    }
    document.documentElement.style.setProperty("--tw-header-h", px + "px");
    return px;
  }

  function colorToHex(name, rawHex) {
    if (rawHex && /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(String(rawHex).trim())) {
      return String(rawHex).trim();
    }
    var k = stripAccents(name);
    for (var key in COLOR_HEX) {
      if (Object.prototype.hasOwnProperty.call(COLOR_HEX, key) && k.indexOf(key) !== -1) {
        return COLOR_HEX[key];
      }
    }
    return "#9ca3af";
  }

  function pickFirstStr(obj, keys) {
    if (!obj || typeof obj !== "object") return "";
    for (var i = 0; i < keys.length; i++) {
      var v = obj[keys[i]];
      if (v !== undefined && v !== null && String(v).trim() !== "") {
        return typeof v === "string" ? v.trim() : String(v);
      }
    }
    return "";
  }

  function flattenSpecsMap(rawSpecs) {
    var map = {};
    var parsed = parseJsonMaybe(rawSpecs);
    if (!parsed) return map;
    if (Object.prototype.toString.call(parsed) === "[object Array]") {
      for (var i = 0; i < parsed.length; i++) {
        var row = parsed[i];
        if (!row || typeof row !== "object") continue;
        var k = pickFirstStr(row, ["label", "name", "key", "title"]);
        var v = pickFirstStr(row, ["value", "val", "content", "detail"]);
        if (k && v) map[stripAccents(k)] = v;
      }
    } else if (typeof parsed === "object") {
      for (var key in parsed) {
        if (!Object.prototype.hasOwnProperty.call(parsed, key)) continue;
        var val = parsed[key];
        if (val !== null && val !== undefined && typeof val !== "object") {
          map[stripAccents(key)] = String(val).trim();
        }
      }
    }
    return map;
  }

  function findSpecVal(map, patterns) {
    for (var p = 0; p < patterns.length; p++) {
      var rx = patterns[p];
      for (var k in map) {
        if (Object.prototype.hasOwnProperty.call(map, k) && rx.test(k) && map[k]) {
          return map[k];
        }
      }
    }
    return "";
  }

  function parseRearCam(raw) {
    var res = { main: "-", ultra: "-", tele: "-" };
    if (!raw) return res;
    var s = String(raw).replace(/\s+/g, " ");
    var parts = s.split(/\s*\+\s*|\s*,\s*|\s*;\s*|\n/);
    for (var i = 0; i < parts.length; i++) {
      var seg = parts[i].trim();
      if (!seg) continue;
      var sl = stripAccents(seg);
      var mpM = seg.match(/(\d+(?:\.\d+)?)\s*MP/i);
      var mp = mpM ? (mpM[1] + " MP") : "";
      var zoomM = seg.match(/(\d+(?:\.\d+)?)\s*[xX]\b/);
      var zoom = zoomM ? (zoomM[1] + " X") : "";
      var hasOis = /\bOIS\b/i.test(seg);
      var lines = [];
      if (mp) lines.push(mp);
      if (zoom) lines.push(zoom);
      if (hasOis) lines.push("OIS");
      var formatted = lines.length ? lines.join("\n") : seg;

      if (/sieu rong|goc rong|ultrawide|ultra/i.test(sl) && res.ultra === "-") {
        res.ultra = formatted;
      } else if (/tele|chup xa|periscope|tiem vong|zoom/i.test(sl) && res.tele === "-") {
        res.tele = formatted;
      } else if (res.main === "-") {
        res.main = formatted;
      } else if (res.ultra === "-") {
        res.ultra = formatted;
      } else if (res.tele === "-") {
        res.tele = formatted;
      }
    }
    return res;
  }

  function parseDisplay(raw, map) {
    var s = String(raw || "");
    var size = findSpecVal(map, [/kich thuoc man/, /screen size/, /man hinh.*inch/]) || "";
    var mat = findSpecVal(map, [/chat lieu man/, /tam nen/, /loai man/, /panel/]) || "";
    var res = findSpecVal(map, [/do phan giai/, /resolution/]) || "";
    var bri = findSpecVal(map, [/do sang/, /brightness/, /nit/]) || "";
    var hz = findSpecVal(map, [/tan so quet/, /lam moi/, /refresh/]) || "";

    if (!size) {
      var sm = s.match(/(\d+(?:\.\d+)?)\s*(?:"|inch|in\b)/i);
      if (sm) size = sm[1] + ' "';
    }
    if (!mat) {
      var mm = s.match(/\b(LTPO\s*AMOLED|Dynamic\s*AMOLED\s*2X|Super\s*Retina\s*XDR\s*OLED|OLED|AMOLED|pOLED|LCD|IPS\s*LCD)\b/i);
      if (mm) mat = mm[1].replace(/\s+/g, " ");
    }
    if (!res) {
      var rm = s.match(/(\d{3,4}\s*[xX×*]\s*\d{3,4})/);
      if (rm) res = rm[1].replace(/\s*[xX×]\s*/g, "*");
    }
    if (!bri) {
      var bm = s.match(/(\d{3,5})\s*nit/i);
      if (bm) bri = bm[1] + " nit";
    }
    if (!hz) {
      var hm = s.match(/(\d{2,3})\s*Hz/i);
      if (hm) hz = hm[1] + " Hz";
    }
    return {
      size: size || "-",
      material: mat || "-",
      resolution: res || "-",
      brightness: bri || "-",
      refresh: hz || "-"
    };
  }

  function normalizeProduct(raw, idx) {
    if (!raw || typeof raw !== "object") return null;
    if (raw.hidden === true || raw.is_hidden === true || raw.active === false || raw.published === false) return null;
    if (String(raw.status || "").toLowerCase() === "hidden") return null;

    var name = pickFirstStr(raw, ["name", "title", "model", "product_name"]);
    if (!name) return null;
    var brand = normBrand(pickFirstStr(raw, ["brand", "manufacturer", "hang"]), name);
    var id = pickFirstStr(raw, ["id", "slug", "sku"]) || slugify(name + "-" + idx);
    var slug = pickFirstStr(raw, ["slug"]) || slugify(name);

    var imgs = parseJsonMaybe(raw.images);
    var img = pickFirstStr(raw, ["image", "thumbnail", "img", "image_url", "cover"]);
    if (!img && Object.prototype.toString.call(imgs) === "[object Array]" && imgs.length) {
      img = typeof imgs[0] === "string" ? imgs[0] : pickFirstStr(imgs[0], ["url", "src", "image"]);
    }
    if (img && img.indexOf("http") !== 0 && img.indexOf("/") !== 0 && img.indexOf("data:") !== 0) {
      img = "./" + img;
    }

    var basePrice = raw.price !== undefined ? raw.price : (raw.sale_price !== undefined ? raw.sale_price : raw.price_vnd);
    var rawVars = parseJsonMaybe(raw.variants || raw.storage_options || raw.options);
    var variants = [];
    if (Object.prototype.toString.call(rawVars) === "[object Array]") {
      for (var v = 0; v < rawVars.length; v++) {
        var vo = rawVars[v];
        if (!vo) continue;
        if (typeof vo === "string") {
          variants.push({ label: vo.trim(), price: basePrice });
        } else if (typeof vo === "object") {
          var vLbl = pickFirstStr(vo, ["label", "name", "storage", "capacity", "config", "variant"]);
          if (!vLbl && vo.ram && vo.storage) vLbl = vo.ram + "+" + vo.storage;
          if (vLbl) {
            variants.push({
              label: vLbl.replace(/\s*\/\s*/g, "+"),
              price: vo.price !== undefined ? vo.price : basePrice
            });
          }
        }
      }
    }
    if (!variants.length) {
      var ramS = pickFirstStr(raw, ["ram"]);
      var romS = pickFirstStr(raw, ["storage", "rom", "memory"]);
      if (ramS && romS) variants.push({ label: ramS + "+" + romS, price: basePrice });
      else if (romS) variants.push({ label: romS, price: basePrice });
    }

    var rawColors = parseJsonMaybe(raw.colors || raw.color_options || raw.swatches);
    var colors = [];
    if (Object.prototype.toString.call(rawColors) === "[object Array]") {
      for (var c = 0; c < rawColors.length; c++) {
        var co = rawColors[c];
        if (!co) continue;
        if (typeof co === "string") {
          colors.push({ name: co, hex: colorToHex(co, ""), image: "" });
        } else if (typeof co === "object") {
          var cn = pickFirstStr(co, ["name", "label", "color"]);
          var ch = pickFirstStr(co, ["hex", "code", "swatch"]);
          var ci = pickFirstStr(co, ["image", "img", "url"]);
          colors.push({ name: cn || "Mặc định", hex: colorToHex(cn, ch), image: ci });
        }
      }
    }

    var map = flattenSpecsMap(raw.specs || raw.specifications || raw.detail_specs);
    var rearRaw = pickFirstStr(raw, ["rear_camera", "camera", "main_camera"]) ||
                  findSpecVal(map, [/camera sau/, /camera chinh/, /he thong camera/]);
    var rear = parseRearCam(rearRaw);
    if (findSpecVal(map, [/camera goc sieu rong/, /sieu rong/])) rear.ultra = findSpecVal(map, [/camera goc sieu rong/, /sieu rong/]);
    if (findSpecVal(map, [/camera tele/, /chup xa/])) rear.tele = findSpecVal(map, [/camera tele/, /chup xa/]);

    var frontCam = pickFirstStr(raw, ["front_camera", "selfie_camera"]) ||
                   findSpecVal(map, [/camera truoc/, /selfie/]) || "-";

    var dispRaw = pickFirstStr(raw, ["display", "screen", "man_hinh"]) ||
                  findSpecVal(map, [/man hinh/, /display/]);
    var disp = parseDisplay(dispRaw, map);

    var batRaw = pickFirstStr(raw, ["battery", "pin"]) || findSpecVal(map, [/^pin/, /dung luong pin/, /battery/]);
    var chargeRaw = pickFirstStr(raw, ["charging", "charge", "sac"]) || findSpecVal(map, [/toc do sac/, /sac nhanh/, /sac co day/, /charging/]);
    var wireCharge = findSpecVal(map, [/khong day/, /wireless/]) || "-";
    var batCap = "-";
    var batSpd = chargeRaw || "-";
    if (batRaw) {
      var capM = String(batRaw).match(/(\d{3,5}\s*mAh)/i);
      batCap = capM ? capM[1] : String(batRaw);
      if (batSpd === "-") {
        var spM = String(batRaw).match(/(\d{2,3}\s*W)/i);
        if (spM) batSpd = spM[1];
      }
    }
    if (batSpd !== "-" && /^\d{2,3}$/.test(batSpd)) batSpd = batSpd + " W";
    if (wireCharge === "-" && batRaw) {
      var wlM = String(batRaw).match(/khong day\s*(\d{2,3}\s*W)/i) || String(stripAccents(batRaw)).match(/khong day\s*(\d{2,3}\s*w)/i);
      if (wlM) wireCharge = wlM[1].toUpperCase();
    }

    var chipRaw = pickFirstStr(raw, ["chip", "chipset", "processor", "cpu"]) ||
                  findSpecVal(map, [/bo xu ly/, /chip/, /vi xu ly/, /processor/, /cpu/]) || "-";
    var procNode = findSpecVal(map, [/cong nghe bo xu ly/, /tien trinh/, /process/]) || "-";
    if (procNode === "-" && chipRaw !== "-") {
      var nmM = chipRaw.match(/(\d+\s*nm)/i);
      if (nmM) procNode = nmM[1];
    }

    var ipRaw = pickFirstStr(raw, ["water_resistance", "ip_rating", "ip"]) ||
                findSpecVal(map, [/chong nuoc/, /khang nuoc/, /khang bui/, /\bip\b/]) || "-";
    var osRaw = pickFirstStr(raw, ["os", "operating_system"]) || findSpecVal(map, [/he dieu hanh/, /\bos\b/]) || "-";
    var dimRaw = pickFirstStr(raw, ["dimensions", "size"]) || findSpecVal(map, [/kich thuoc(?! man)/, /dimension/]) || "-";
    var weightRaw = pickFirstStr(raw, ["weight", "trong_luong"]) || findSpecVal(map, [/trong luong/, /khoi luong/, /weight/]) || "-";

    var yearNum = parseInt(pickFirstStr(raw, ["year", "release_year", "nam"]), 10);
    var badgeStr = pickFirstStr(raw, ["badge", "tag", "label"]);
    var isNew = yearNum >= 2026 || /2026|moi|new/i.test(stripAccents(badgeStr)) || /2026/.test(name) || raw.is_new === true;

    return {
      id: id,
      slug: slug,
      name: name,
      brand: brand,
      image: img || PLACEHOLDER_IMG,
      price: basePrice,
      variants: variants,
      colors: colors,
      isNew: isNew,
      specs: {
        camMain: rear.main,
        camUltra: rear.ultra,
        camTele: rear.tele,
        camFront: frontCam,
        batteryCap: batCap,
        chargeSpeed: batSpd,
        chargeWireless: wireCharge,
        screenSize: disp.size,
        screenMaterial: disp.material,
        screenRes: disp.resolution,
        screenBrightness: disp.brightness,
        screenRefresh: disp.refresh,
        chip: chipRaw,
        chipNode: procNode,
        os: osRaw,
        ip: ipRaw,
        dimensions: dimRaw,
        weight: weightRaw
      }
    };
  }

  function extractArrayFromPayload(payload) {
    if (!payload) return null;
    if (Object.prototype.toString.call(payload) === "[object Array]") return payload;
    if (typeof payload === "object") {
      if (Object.prototype.toString.call(payload.products) === "[object Array]") return payload.products;
      if (Object.prototype.toString.call(payload.data) === "[object Array]") return payload.data;
      if (Object.prototype.toString.call(payload.items) === "[object Array]") return payload.items;
    }
    return null;
  }

  function finalizeProducts(rawList) {
    var out = [];
    var seen = {};
    var bCounts = {};
    for (var i = 0; i < rawList.length; i++) {
      var p = normalizeProduct(rawList[i], i);
      if (!p) continue;
      if (seen[p.id]) continue;
      seen[p.id] = true;
      out.push(p);
      bCounts[p.brand] = (bCounts[p.brand] || 0) + 1;
    }

    var brands = [];
    for (var b in bCounts) {
      if (Object.prototype.hasOwnProperty.call(bCounts, b)) brands.push(b);
    }
    brands.sort(function (a, b) {
      var ia = BRAND_ORDER.indexOf(a);
      var ib = BRAND_ORDER.indexOf(b);
      if (ia !== -1 && ib !== -1) return ia - ib;
      if (ia !== -1) return -1;
      if (ib !== -1) return 1;
      return bCounts[b] - bCounts[a];
    });

    state.products = out;
    state.brands = brands;
    if (!state.megaBrand && brands.length) state.megaBrand = brands[0];
    state.loaded = true;
    state.loading = false;

    var cbs = state.loadCallbacks.slice();
    state.loadCallbacks = [];
    for (var k = 0; k < cbs.length; k++) {
      try { cbs[k](); } catch (e) {}
    }
  }

  function ensureProducts(cb) {
    if (state.loaded) {
      if (cb) cb();
      return;
    }
    if (cb) state.loadCallbacks.push(cb);
    if (state.loading) return;
    state.loading = true;

    var winCandidates = [window.__TW_PRODUCTS__, window.ALL_PRODUCTS, window.products, window.catalogProducts];
    for (var i = 0; i < winCandidates.length; i++) {
      var arr = extractArrayFromPayload(winCandidates[i]);
      if (arr && arr.length > 0) {
        finalizeProducts(arr);
        return;
      }
    }

    if (typeof window.fetch === "function") {
      window.fetch("./data/products.json", { cache: "no-cache" })
        .then(function (r) { return r && r.ok ? r.json() : []; })
        .then(function (json) { finalizeProducts(extractArrayFromPayload(json) || []); })
        .catch(function () { finalizeProducts([]); });
    } else {
      finalizeProducts([]);
    }
  }

  function getProductsByBrand(brand, limit) {
    var list = [];
    for (var i = 0; i < state.products.length; i++) {
      if (state.products[i].brand === brand) list.push(state.products[i]);
    }
    list.sort(function (a, b) {
      if (a.isNew && !b.isNew) return -1;
      if (!a.isNew && b.isNew) return 1;
      return 0;
    });
    return limit ? list.slice(0, limit) : list;
  }

  function findProductByIdOrSlug(id) {
    if (!id) return null;
    for (var i = 0; i < state.products.length; i++) {
      var p = state.products[i];
      if (p.id === id || p.slug === id) return p;
    }
    return null;
  }

  function goToBrandCatalog(brand) {
    if (typeof window.__TW_OPEN_CATALOG__ === "function" && (window.innerWidth || document.documentElement.clientWidth || 1024) >= 1024) {
      closeMega(true);
      closeCompareView(true);
      window.__TW_OPEN_CATALOG__(brand || "ALL");
      return;
    }

    closeMega(true);
    closeCompareView(true);
    if (window.location.hash !== "#dien-thoai") {
      window.location.hash = "#dien-thoai";
    }
    if (!brand) return;
    setTimeout(function () {
      var target = stripAccents(brand);
      var btns = document.querySelectorAll("#filter-panel button, .brand-filter button, [data-brand], button");
      for (var i = 0; i < btns.length; i++) {
        var b = btns[i];
        if (closestEl(b, "#tw-mi-mega, #tw-mi-compare-view, #tw-cmp-picker, header, footer")) continue;
        var db = stripAccents(b.getAttribute("data-brand") || "");
        var tx = stripAccents(b.textContent || "").trim();
        if (db === target || tx === target || (target === "iphone" && (db === "apple" || tx === "apple"))) {
          b.click();
          return;
        }
      }
    }, 180);
  }

  /* ===================== 1. COMPACT TEXT-BRAND POPUP "DI DONG" ===================== */
  var megaEl = null;
  var megaBg = null;
  var megaBrandGrid = null;
  var megaCardsWrap = null;
  var megaAllBrandBtn = null;
  var megaCompareBtn = null;

  function buildMegaShell() {
    if (megaEl) return;

    megaBg = el("div");
    megaBg.id = "tw-mi-mega-backdrop";
    megaBg.setAttribute("aria-hidden", "true");
    megaBg.addEventListener("click", function () { closeMega(true); });
    document.body.appendChild(megaBg);

    megaEl = el("div");
    megaEl.id = "tw-mi-mega";
    megaEl.setAttribute("role", "region");
    megaEl.setAttribute("aria-label", "Danh mục hãng điện thoại");

    var inner = el("div", "tw-mi-mega-inner");

    var mobHead = el("div", "tw-mi-mega-head-mob");
    mobHead.appendChild(el("span", "", "Di động"));
    var closeBtn = el("button", "tw-mi-mega-close", "×");
    closeBtn.type = "button";
    closeBtn.setAttribute("aria-label", "Đóng menu Di động");
    closeBtn.addEventListener("click", function () { closeMega(true); });
    mobHead.appendChild(closeBtn);
    inner.appendChild(mobHead);

    var body = el("div", "tw-mi-mega-body");
    var side = el("div", "tw-mi-mega-sidebar");
    var cat = el("div", "tw-mi-mega-cat", "Hãng điện thoại");
    side.appendChild(cat);
    megaBrandGrid = el("div", "tw-mi-mega-brand-grid");
    side.appendChild(megaBrandGrid);
    body.appendChild(side);

    var right = el("div", "tw-mi-mega-right");
    megaCardsWrap = el("div", "tw-mi-mega-cards");
    right.appendChild(megaCardsWrap);

    var foot = el("div", "tw-mi-mega-foot");
    var bar = el("div", "tw-mi-action-bar");

    var allBtn = el("button", "tw-mi-action-btn");
    allBtn.type = "button";
    allBtn.innerHTML = SVG_ICONS.list + "<span>Tất cả hãng</span>";
    allBtn.addEventListener("click", function () { goToBrandCatalog(""); });

    megaAllBrandBtn = el("button", "tw-mi-action-btn");
    megaAllBrandBtn.type = "button";
    megaAllBrandBtn.innerHTML = SVG_ICONS.grid + "<span>Tất cả</span>";
    megaAllBrandBtn.addEventListener("click", function () { goToBrandCatalog(state.megaBrand); });

    megaCompareBtn = el("button", "tw-mi-action-btn");
    megaCompareBtn.type = "button";
    megaCompareBtn.innerHTML = SVG_ICONS.compare + "<span>So sánh</span>";
    megaCompareBtn.addEventListener("click", function () {
      var brandList = getProductsByBrand(state.megaBrand, 3);
      var ids = [];
      for (var i = 0; i < brandList.length; i++) ids.push(brandList[i].slug);
      closeMega(true);
      openCompareView(ids);
    });

    bar.appendChild(allBtn);
    bar.appendChild(megaAllBrandBtn);
    bar.appendChild(megaCompareBtn);
    foot.appendChild(bar);
    right.appendChild(foot);

    body.appendChild(right);
    inner.appendChild(body);
    megaEl.appendChild(inner);
    document.body.appendChild(megaEl);

    megaEl.addEventListener("mouseenter", function () {
      if (state.megaCloseTimer) { clearTimeout(state.megaCloseTimer); state.megaCloseTimer = null; }
    });
    megaEl.addEventListener("mouseleave", function () {
      if (isDesktopHover()) scheduleCloseMega();
    });
  }

  function isDesktopHover() {
    var w = window.innerWidth || document.documentElement.clientWidth || 1024;
    if (w < 1024) return false;
    try {
      return !!(window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches);
    } catch (e) {
      return true;
    }
  }

  function renderMegaBrands() {
    if (!megaBrandGrid) return;
    megaBrandGrid.innerHTML = "";
    for (var i = 0; i < state.brands.length; i++) {
      (function (brand) {
        var btn = el("button", "tw-mi-mega-brand-btn" + (brand === state.megaBrand ? " is-active" : ""), brand);
        btn.type = "button";
        btn.setAttribute("data-brand", brand);
        btn.addEventListener("click", function () {
          state.megaBrand = brand;
          renderMegaBrands();
          renderMegaCards(brand);
        });
        btn.addEventListener("mouseenter", function () {
          if (!isDesktopHover() || state.megaBrand === brand) return;
          state.megaBrand = brand;
          renderMegaBrands();
          renderMegaCards(brand);
        });
        megaBrandGrid.appendChild(btn);
      })(state.brands[i]);
    }
  }

  function renderMegaCards(brand) {
    if (!megaCardsWrap) return;
    megaCardsWrap.innerHTML = "";
    if (megaAllBrandBtn) {
      megaAllBrandBtn.innerHTML = SVG_ICONS.grid + "<span>Tất cả " + esc(brand || "") + "</span>";
    }
    var list = getProductsByBrand(brand, 5);
    if (!list.length) {
      megaCardsWrap.appendChild(el("div", "tw-mi-mega-empty", state.loaded ? "Chưa có sản phẩm cho hãng này." : "Đang tải sản phẩm..."));
      return;
    }

    var cards = [];
    for (var i = 0; i < list.length; i++) {
      var p = list[i];
      var a = el("a", "tw-mi-mega-card");
      a.href = "#dien-thoai/" + p.slug;
      a.addEventListener("click", function () {
        closeMega(true);
      });
      if (p.isNew) a.appendChild(el("span", "tw-mi-mega-badge", "Mới"));

      var iw = el("div", "tw-mi-mega-img-wrap");
      var im = el("img", "tw-mi-mega-img");
      im.src = p.image;
      im.alt = p.name;
      im.loading = "lazy";
      im.decoding = "async";
      im.onerror = function () { this.onerror = null; this.src = PLACEHOLDER_IMG; };
      iw.appendChild(im);
      a.appendChild(iw);

      a.appendChild(el("span", "tw-mi-mega-name", p.name));
      megaCardsWrap.appendChild(a);
      cards.push(a);
    }

    /* Hieu ung luon song nhe tu trai sang phai bang GPU */
    var raf = window.requestAnimationFrame || function (f) { return setTimeout(f, 16); };
    raf(function () {
      for (var k = 0; k < cards.length; k++) {
        (function (node, delay) {
          setTimeout(function () { node.classList.add("is-in"); }, delay);
        })(cards[k], k * 42);
      }
    });
  }

  function openMega() {
    buildMegaShell();
    measureHeader();
    if (state.megaCloseTimer) { clearTimeout(state.megaCloseTimer); state.megaCloseTimer = null; }
    state.megaOpen = true;
    megaBg.classList.add("is-open");
    megaEl.classList.add("is-open");

    ensureProducts(function () {
      renderMegaBrands();
      renderMegaCards(state.megaBrand);
    });
    if (!state.loaded) {
      renderMegaCards(state.megaBrand);
    }
  }

  function scheduleCloseMega() {
    if (state.megaCloseTimer) clearTimeout(state.megaCloseTimer);
    state.megaCloseTimer = setTimeout(function () {
      closeMega(false);
    }, 180);
  }

  function closeMega(immediate) {
    if (state.megaOpenTimer) { clearTimeout(state.megaOpenTimer); state.megaOpenTimer = null; }
    if (state.megaCloseTimer) { clearTimeout(state.megaCloseTimer); state.megaCloseTimer = null; }
    if (!megaEl) return;
    if (immediate || state.megaOpen) {
      state.megaOpen = false;
      megaEl.classList.remove("is-open");
      megaBg.classList.remove("is-open");
    }
  }

  function isDiDongNavNode(node) {
    if (!node || !closestEl(node, "header, nav")) return false;
    if (closestEl(node, "#tw-mi-mega, #tw-mi-compare-view, footer")) return false;
    var href = (node.getAttribute("href") || "").toLowerCase();
    var txt = stripAccents(node.textContent || "").replace(/\s+/g, " ").trim();
    if (href === "#dien-thoai" || href === "#di-dong" || href === "/#dien-thoai") return true;
    if (txt === "di dong" || txt === "dien thoai") return true;
    return false;
  }

  function bindHeaderDiDong() {
    var nodes = document.querySelectorAll("header a, header button");
    for (var i = 0; i < nodes.length; i++) {
      var n = nodes[i];
      if (!isDiDongNavNode(n) || n.getAttribute("data-tw-mi-bound") === "1") continue;
      n.setAttribute("data-tw-mi-bound", "1");

      n.addEventListener("mouseenter", function () {
        if (!isDesktopHover()) return;
        if (state.megaCloseTimer) { clearTimeout(state.megaCloseTimer); state.megaCloseTimer = null; }
        if (state.megaOpen) return;
        state.megaOpenTimer = setTimeout(openMega, 60);
      });

      n.addEventListener("mouseleave", function () {
        if (!isDesktopHover()) return;
        if (state.megaOpenTimer) { clearTimeout(state.megaOpenTimer); state.megaOpenTimer = null; }
        scheduleCloseMega();
      });

      n.addEventListener("click", function (ev) {
        if (isDesktopHover()) {
          if (state.megaOpen) {
            closeMega(true);
            return;
          }
          ev.preventDefault();
          openMega();
        } else {
          ev.preventDefault();
          if (state.megaOpen) closeMega(true);
          else openMega();
        }
      });
    }
  }

  /* ===================== 2. TRANG "SO SANH" PHONG CACH XIAOMI ===================== */
  var cmpView = null;
  var cmpSticky = null;
  var cmpStickyGrid = null;
  var cmpShowcase = null;
  var cmpGroupsWrap = null;
  var cmpFloatDiffBtn = null;
  var cmpDiffPill = null;
  var pickerEl = null;
  var pickerSearch = null;
  var pickerBrandsWrap = null;
  var pickerListWrap = null;

  function buildCompareShell() {
    if (cmpView) return;

    cmpView = el("section");
    cmpView.id = "tw-mi-compare-view";
    cmpView.setAttribute("aria-label", "So sánh điện thoại");

    var wrap = el("div", "tw-cmp-wrap");
    var topbar = el("div", "tw-cmp-topbar");
    var back = el("a", "tw-cmp-back", "‹ Quay lại Điện thoại");
    back.href = "#dien-thoai";
    back.addEventListener("click", function () { closeCompareView(true); });
    topbar.appendChild(back);
    wrap.appendChild(topbar);

    wrap.appendChild(el("h1", "tw-cmp-title", "Điện thoại nào phù hợp với bạn?"));

    cmpSticky = el("div", "tw-cmp-sticky");
    cmpStickyGrid = el("div", "tw-cmp-grid");
    cmpSticky.appendChild(cmpStickyGrid);
    wrap.appendChild(cmpSticky);

    cmpShowcase = el("div", "tw-cmp-showcase tw-cmp-grid");
    wrap.appendChild(cmpShowcase);

    cmpGroupsWrap = el("div", "tw-cmp-groups");
    wrap.appendChild(cmpGroupsWrap);

    cmpView.appendChild(wrap);

    var mainEl = document.querySelector("main");
    if (mainEl) {
      mainEl.insertBefore(cmpView, mainEl.firstChild);
    } else {
      var headerEl = document.querySelector("header");
      if (headerEl && headerEl.parentNode) {
        headerEl.parentNode.insertBefore(cmpView, headerEl.nextSibling);
      } else {
        document.body.appendChild(cmpView);
      }
    }

    /* Nut noi goc duoi phai: Chi xem diem khac biet */
    cmpFloatDiffBtn = el("button");
    cmpFloatDiffBtn.id = "tw-cmp-float-diff";
    cmpFloatDiffBtn.type = "button";
    cmpFloatDiffBtn.title = "Chỉ xem điểm khác biệt";
    cmpFloatDiffBtn.setAttribute("aria-label", "Chỉ xem điểm khác biệt");
    cmpFloatDiffBtn.innerHTML = SVG_ICONS.compare;
    cmpFloatDiffBtn.addEventListener("click", toggleDiffOnly);
    document.body.appendChild(cmpFloatDiffBtn);

    buildPickerShell();
  }

  function buildPickerShell() {
    if (pickerEl) return;
    pickerEl = el("div");
    pickerEl.id = "tw-cmp-picker";
    pickerEl.setAttribute("role", "dialog");
    pickerEl.setAttribute("aria-modal", "true");
    pickerEl.setAttribute("aria-label", "Chọn điện thoại để so sánh");

    var bg = el("div", "tw-cmp-picker-bg");
    bg.addEventListener("click", closePicker);
    pickerEl.appendChild(bg);

    var card = el("div", "tw-cmp-picker-card");
    var head = el("div", "tw-cmp-picker-head");

    var tRow = el("div", "tw-cmp-picker-title-row");
    tRow.appendChild(el("strong", "", "Chọn điện thoại"));
    var cls = el("button", "tw-cmp-picker-close", "×");
    cls.type = "button";
    cls.setAttribute("aria-label", "Đóng");
    cls.addEventListener("click", closePicker);
    tRow.appendChild(cls);
    head.appendChild(tRow);

    pickerSearch = el("input", "tw-cmp-picker-search");
    pickerSearch.type = "search";
    pickerSearch.placeholder = "Tìm tên điện thoại (vd: iPhone 16, Xiaomi, S25...)";
    pickerSearch.addEventListener("input", function () {
      state.pickerQuery = pickerSearch.value || "";
      renderPickerList();
    });
    head.appendChild(pickerSearch);

    pickerBrandsWrap = el("div", "tw-cmp-picker-brands");
    head.appendChild(pickerBrandsWrap);
    card.appendChild(head);

    pickerListWrap = el("div", "tw-cmp-picker-list");
    card.appendChild(pickerListWrap);

    pickerEl.appendChild(card);
    document.body.appendChild(pickerEl);
  }

  function openPicker(slotIdx) {
    state.pickerSlot = slotIdx;
    state.pickerQuery = "";
    pickerSearch.value = "";
    renderPickerBrands();
    renderPickerList();
    pickerEl.classList.add("is-open");
    setTimeout(function () {
      try { pickerSearch.focus(); } catch (e) {}
    }, 60);
  }

  function closePicker() {
    if (!pickerEl) return;
    pickerEl.classList.remove("is-open");
    state.pickerSlot = -1;
  }

  function renderPickerBrands() {
    pickerBrandsWrap.innerHTML = "";
    var allList = ["ALL"].concat(state.brands);
    for (var i = 0; i < allList.length; i++) {
      (function (b) {
        var btn = el("button", "tw-cmp-pbrand" + (state.pickerBrand === b ? " is-active" : ""), b === "ALL" ? "Tất cả" : b);
        btn.type = "button";
        btn.addEventListener("click", function () {
          state.pickerBrand = b;
          renderPickerBrands();
          renderPickerList();
        });
        pickerBrandsWrap.appendChild(btn);
      })(allList[i]);
    }
  }

  function renderPickerList() {
    pickerListWrap.innerHTML = "";
    var q = stripAccents(state.pickerQuery).trim();
    var currentId = state.cmpIds[state.pickerSlot];
    var shown = 0;

    for (var i = 0; i < state.products.length; i++) {
      var p = state.products[i];
      if (state.pickerBrand !== "ALL" && p.brand !== state.pickerBrand) continue;
      if (q && stripAccents(p.name + " " + p.brand).indexOf(q) === -1) continue;

      (function (prod) {
        var row = el("button", "tw-cmp-pitem" + (prod.slug === currentId ? " is-selected" : ""));
        row.type = "button";
        var im = el("img", "tw-cmp-pitem-img");
        im.src = prod.image;
        im.alt = prod.name;
        im.loading = "lazy";
        im.decoding = "async";
        im.onerror = function () { this.onerror = null; this.src = PLACEHOLDER_IMG; };
        row.appendChild(im);

        var meta = el("span", "tw-cmp-pitem-meta");
        meta.appendChild(el("span", "tw-cmp-pitem-name", prod.name));
        meta.appendChild(el("span", "tw-cmp-pitem-sub", prod.brand + " · " + fmtPrice(prod.price)));
        row.appendChild(meta);

        row.addEventListener("click", function () {
          state.cmpIds[state.pickerSlot] = prod.slug;
          state.cmpVarIdx[state.pickerSlot] = 0;
          state.cmpColorIdx[state.pickerSlot] = 0;
          closePicker();
          syncCompareHash();
          renderCompareAll();
        });
        pickerListWrap.appendChild(row);
      })(p);

      shown++;
      if (shown >= 80) break;
    }

    if (!shown) {
      pickerListWrap.appendChild(el("div", "tw-cmp-empty-diff", "Không tìm thấy điện thoại phù hợp."));
    }
  }

  function toggleDiffOnly() {
    state.cmpDiffOnly = !state.cmpDiffOnly;
    if (cmpDiffPill) {
      if (state.cmpDiffOnly) cmpDiffPill.classList.add("is-active");
      else cmpDiffPill.classList.remove("is-active");
    }
    if (cmpFloatDiffBtn) {
      if (state.cmpDiffOnly) cmpFloatDiffBtn.classList.add("is-active");
      else cmpFloatDiffBtn.classList.remove("is-active");
    }
    renderCompareTable();
  }

  function ensureDefaultCmpIds(preferredIds) {
    var picked = [];
    if (preferredIds && preferredIds.length) {
      for (var i = 0; i < preferredIds.length && picked.length < 3; i++) {
        var found = findProductByIdOrSlug(preferredIds[i]);
        if (found && picked.indexOf(found.slug) === -1) picked.push(found.slug);
      }
    }
    for (var j = 0; j < state.products.length && picked.length < 3; j++) {
      var cand = state.products[j];
      if (picked.indexOf(cand.slug) === -1) picked.push(cand.slug);
    }
    state.cmpIds = picked;
    state.cmpVarIdx = [0, 0, 0];
    state.cmpColorIdx = [0, 0, 0];
  }

  function syncCompareHash() {
    if (!state.cmpIds.length) return;
    var nextHash = "#so-sanh?ids=" + encodeURIComponent(state.cmpIds.join(","));
    if (window.history && window.history.replaceState) {
      try {
        window.history.replaceState(null, "", nextHash);
      } catch (e) {}
    }
  }

  function getActiveCompareProducts() {
    var out = [];
    for (var i = 0; i < 3; i++) {
      var p = findProductByIdOrSlug(state.cmpIds[i]);
      if (p) out.push(p);
    }
    return out;
  }

  function renderCompareAll() {
    var prods = getActiveCompareProducts();
    renderCompareSelectors(prods);
    renderCompareShowcase(prods);
    renderCompareTable();
  }

  function renderCompareSelectors(prods) {
    cmpStickyGrid.innerHTML = "";

    var catCol = el("div", "tw-cmp-cat-col");
    var catBox = el("div", "tw-cmp-cat-box");
    catBox.appendChild(el("span", "", "Điện thoại"));
    cmpDiffPill = el("button", "tw-cmp-diff-pill" + (state.cmpDiffOnly ? " is-active" : ""), "Khác biệt");
    cmpDiffPill.type = "button";
    cmpDiffPill.addEventListener("click", toggleDiffOnly);
    catBox.appendChild(cmpDiffPill);
    catCol.appendChild(catBox);
    cmpStickyGrid.appendChild(catCol);

    for (var i = 0; i < 3; i++) {
      (function (slot) {
        var col = el("div", "tw-cmp-slot-col-" + slot);
        var btn = el("button", "tw-cmp-select-btn");
        btn.type = "button";
        var p = prods[slot];
        btn.innerHTML = '<span class="tw-cmp-select-name">' + esc(p ? p.name : "Chọn máy") + '</span>' + SVG_ICONS.chev;
        btn.addEventListener("click", function () { openPicker(slot); });
        col.appendChild(btn);
        cmpStickyGrid.appendChild(col);
      })(i);
    }
  }

  function renderCompareShowcase(prods) {
    cmpShowcase.innerHTML = "";
    cmpShowcase.appendChild(el("div", "tw-cmp-cat-col"));

    for (var i = 0; i < 3; i++) {
      (function (slot) {
        var p = prods[slot];
        var col = el("div", "tw-cmp-phone-col tw-cmp-slot-col-" + slot);
        if (!p) {
          cmpShowcase.appendChild(col);
          return;
        }

        var cIdx = state.cmpColorIdx[slot] || 0;
        var activeColor = (p.colors && p.colors[cIdx]) ? p.colors[cIdx] : null;
        var imgUrl = (activeColor && activeColor.image) ? activeColor.image : p.image;

        var imgBox = el("a", "tw-cmp-phone-img-box");
        imgBox.href = "#dien-thoai/" + p.slug;
        imgBox.addEventListener("click", function () { closeCompareView(true); });
        var im = el("img", "tw-cmp-phone-img");
        im.src = imgUrl;
        im.alt = p.name;
        im.decoding = "async";
        im.onerror = function () { this.onerror = null; this.src = PLACEHOLDER_IMG; };
        imgBox.appendChild(im);
        col.appendChild(imgBox);

        if (p.colors && p.colors.length) {
          var swWrap = el("div", "tw-cmp-colors");
          for (var c = 0; c < p.colors.length && c < 6; c++) {
            (function (colorIdx) {
              var clr = p.colors[colorIdx];
              var sw = el("button", "tw-cmp-swatch" + (colorIdx === cIdx ? " is-active" : ""));
              sw.type = "button";
              sw.title = clr.name;
              sw.setAttribute("aria-label", clr.name);
              var dot = el("span", "tw-cmp-swatch-dot");
              dot.style.backgroundColor = clr.hex;
              sw.appendChild(dot);
              sw.addEventListener("click", function () {
                state.cmpColorIdx[slot] = colorIdx;
                renderCompareShowcase(getActiveCompareProducts());
              });
              swWrap.appendChild(sw);
            })(c);
          }
          col.appendChild(swWrap);
        }

        var vIdx = state.cmpVarIdx[slot] || 0;
        var activePrice = p.price;
        if (p.variants && p.variants.length) {
          var vWrap = el("div", "tw-cmp-variants");
          for (var v = 0; v < p.variants.length && v < 4; v++) {
            (function (varIdx) {
              var vo = p.variants[varIdx];
              var vb = el("button", "tw-cmp-var-btn" + (varIdx === vIdx ? " is-active" : ""), vo.label);
              vb.type = "button";
              vb.addEventListener("click", function () {
                state.cmpVarIdx[slot] = varIdx;
                renderCompareShowcase(getActiveCompareProducts());
                renderCompareTable();
              });
              vWrap.appendChild(vb);
            })(v);
          }
          col.appendChild(vWrap);
          if (p.variants[vIdx] && p.variants[vIdx].price !== undefined) {
            activePrice = p.variants[vIdx].price;
          }
        }

        col.appendChild(el("div", "tw-cmp-price", fmtPrice(activePrice)));
        col.appendChild(el("div", "tw-cmp-price-src", "Nguồn giá: Tổng hợp"));

        var det = el("a", "tw-cmp-detail-link", "Xem chi tiết ›");
        det.href = "#dien-thoai/" + p.slug;
        det.addEventListener("click", function () { closeCompareView(true); });
        col.appendChild(det);

        cmpShowcase.appendChild(col);
      })(i);
    }
  }

  function appendStackedValue(cell, val) {
    var s = val && String(val).trim() ? String(val).trim() : "-";
    if (s === "-") {
      cell.appendChild(el("span", "tw-cmp-dash", "-"));
      return;
    }
    var lines = s.split("\n");
    for (var i = 0; i < lines.length; i++) {
      cell.appendChild(el("span", "tw-cmp-val-line", lines[i].trim()));
    }
  }

  function renderCompareTable() {
    var prods = getActiveCompareProducts();
    cmpGroupsWrap.innerHTML = "";
    if (!prods.length) {
      cmpGroupsWrap.appendChild(el("div", "tw-cmp-empty-diff", "Đang tải dữ liệu so sánh..."));
      return;
    }

    var groups = [
      {
        icon: SVG_ICONS.camRear,
        title: "Camera sau",
        rows: [
          { label: "Camera chính", fn: function (p) { return p.specs.camMain; } },
          { label: "Camera góc siêu rộng", fn: function (p) { return p.specs.camUltra; } },
          { label: "Camera chụp xa", fn: function (p) { return p.specs.camTele; } }
        ]
      },
      {
        icon: SVG_ICONS.camFront,
        title: "Camera trước",
        rows: [
          { label: "Camera trước", fn: function (p) { return p.specs.camFront; } }
        ]
      },
      {
        icon: SVG_ICONS.battery,
        title: "Pin & Sạc",
        rows: [
          { label: "Dung lượng pin", fn: function (p) { return p.specs.batteryCap; } },
          { label: "Tốc độ sạc", fn: function (p) { return p.specs.chargeSpeed; } },
          { label: "Tốc độ sạc không dây", fn: function (p) { return p.specs.chargeWireless; } }
        ]
      },
      {
        icon: SVG_ICONS.screen,
        title: "Màn hình",
        rows: [
          { label: "Kích thước màn hình", fn: function (p) { return p.specs.screenSize; } },
          { label: "Chất liệu màn hình", fn: function (p) { return p.specs.screenMaterial; } },
          { label: "Độ phân giải", fn: function (p) { return p.specs.screenRes; } },
          { label: "Độ sáng cao nhất", fn: function (p) { return p.specs.screenBrightness; } },
          { label: "Tốc độ làm mới", fn: function (p) { return p.specs.screenRefresh; } }
        ]
      },
      {
        icon: SVG_ICONS.cpu,
        title: "Hiệu năng & Hệ điều hành",
        rows: [
          { label: "Bộ xử lý", fn: function (p) { return p.specs.chip; } },
          { label: "Công nghệ bộ xử lý", fn: function (p) { return p.specs.chipNode; } },
          { label: "Hệ điều hành", fn: function (p) { return p.specs.os; } }
        ]
      },
      {
        icon: SVG_ICONS.water,
        title: "Kháng nước & Thiết kế",
        rows: [
          { label: "Chống nước, tia nước bắn và bụi", fn: function (p) { return p.specs.ip; } },
          { label: "Kích thước", fn: function (p) { return p.specs.dimensions; } },
          { label: "Trọng lượng", fn: function (p) { return p.specs.weight; } }
        ]
      },
      {
        icon: SVG_ICONS.tag,
        title: "Giá tham khảo",
        rows: [
          {
            label: "Giá bán (Nguồn giá: Tổng hợp)",
            fn: function (p, slot) {
              var vi = state.cmpVarIdx[slot] || 0;
              var pr = (p.variants && p.variants[vi] && p.variants[vi].price !== undefined) ? p.variants[vi].price : p.price;
              return fmtPrice(pr);
            }
          }
        ]
      }
    ];

    var totalRowsRendered = 0;
    var mobile = (window.innerWidth || document.documentElement.clientWidth || 1024) < 768;

    for (var g = 0; g < groups.length; g++) {
      var grp = groups[g];
      var grpEl = el("div", "tw-cmp-group");
      var gHead = el("div", "tw-cmp-group-head");
      gHead.innerHTML = grp.icon + '<span class="tw-cmp-group-name">' + esc(grp.title) + "</span>";
      grpEl.appendChild(gHead);

      var renderedInGrp = 0;
      for (var r = 0; r < grp.rows.length; r++) {
        var def = grp.rows[r];
        var vals = [];
        var checkSet = {};
        var distinct = 0;
        var visibleSlots = mobile ? Math.min(2, prods.length) : prods.length;

        for (var s = 0; s < 3; s++) {
          var v = prods[s] ? String(def.fn(prods[s], s) || "-") : "-";
          vals.push(v);
          if (s < visibleSlots) {
            var normV = stripAccents(v).replace(/\s+/g, " ").trim();
            if (!checkSet[normV]) { checkSet[normV] = true; distinct++; }
          }
        }

        var isDiff = distinct > 1;
        if (state.cmpDiffOnly && !isDiff) continue;

        var rowEl = el("div", "tw-cmp-row tw-cmp-grid" + (isDiff ? " is-diff" : ""));
        rowEl.appendChild(el("div", "tw-cmp-label", def.label));
        for (var c = 0; c < 3; c++) {
          var cell = el("div", "tw-cmp-val tw-cmp-slot-col-" + c);
          appendStackedValue(cell, vals[c]);
          rowEl.appendChild(cell);
        }
        grpEl.appendChild(rowEl);
        renderedInGrp++;
        totalRowsRendered++;
      }

      if (renderedInGrp > 0) cmpGroupsWrap.appendChild(grpEl);
    }

    if (totalRowsRendered === 0) {
      cmpGroupsWrap.appendChild(el("div", "tw-cmp-empty-diff", "Các máy đang chọn có thông số giống nhau ở mục hiển thị."));
    }
  }

  function parseIdsFromHash() {
    var h = window.location.hash || "";
    var m = h.match(/[?&]ids=([^&]+)/i);
    if (!m) return [];
    try {
      return decodeURIComponent(m[1]).split(",").map(function (x) { return x.trim(); }).filter(Boolean);
    } catch (e) {
      return [];
    }
  }

  function openCompareView(preferredIds) {
    buildCompareShell();
    measureHeader();
    document.body.classList.add("tw-mi-compare-active");
    if (window.scrollTo) window.scrollTo(0, 0);

    var targetHash = "#so-sanh";
    if (preferredIds && preferredIds.length) {
      targetHash = "#so-sanh?ids=" + encodeURIComponent(preferredIds.join(","));
    }
    if ((window.location.hash || "").toLowerCase().indexOf("#so-sanh") !== 0) {
      window.location.hash = targetHash;
    }

    ensureProducts(function () {
      var hashIds = parseIdsFromHash();
      ensureDefaultCmpIds((preferredIds && preferredIds.length) ? preferredIds : (hashIds.length ? hashIds : state.cmpIds));
      renderCompareAll();
    });
  }

  function closeCompareView(skipHash) {
    document.body.classList.remove("tw-mi-compare-active");
    closePicker();
    if (!skipHash && (window.location.hash || "").toLowerCase().indexOf("#so-sanh") === 0) {
      window.location.hash = "#dien-thoai";
    }
  }

  function handleHash() {
    var h = (window.location.hash || "").toLowerCase();
    closeMega(true);
    if (h === "#so-sanh" || h.indexOf("#so-sanh?") === 0 || h.indexOf("#so-sanh/") === 0) {
      openCompareView(parseIdsFromHash());
    } else if (document.body.classList.contains("tw-mi-compare-active")) {
      closeCompareView(true);
    }
  }

  function bindCompareLinks() {
    document.addEventListener("click", function (ev) {
      if (closestEl(ev.target, "#tw-mi-compare-view, #tw-cmp-picker, #tw-mi-mega")) return;
      var hit = closestEl(ev.target, 'a[href^="#so-sanh"], a[href="/#so-sanh"]');
      if (hit) {
        ev.preventDefault();
        openCompareView([]);
      }
    }, true);
  }

  function onScroll() {
    if (!cmpSticky || !document.body.classList.contains("tw-mi-compare-active")) return;
    var y = window.pageYOffset || document.documentElement.scrollTop || 0;
    if (y > 90) cmpSticky.classList.add("is-stuck");
    else cmpSticky.classList.remove("is-stuck");
  }

  function boot() {
    measureHeader();
    bindHeaderDiDong();
    bindCompareLinks();
    handleHash();

    window.addEventListener("hashchange", handleHash);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", function () {
      measureHeader();
      if (document.body.classList.contains("tw-mi-compare-active") && state.loaded) {
        renderCompareTable();
      }
    }, { passive: true });
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape") {
        closePicker();
        closeMega(true);
      }
    });

    /* Tải trước dữ liệu ngầm sau khi trang chính ổn định để mở popup tức thì */
    setTimeout(function () {
      bindHeaderDiDong();
      ensureProducts();
    }, 500);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();