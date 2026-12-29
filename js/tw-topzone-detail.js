(function () {
  "use strict";
  if (window.__TW_TOPZONE_DETAIL_INIT__) return;
  window.__TW_TOPZONE_DETAIL_INIT__ = true;

  var GROUP_ORDER = [
    "Cấu hình & Bộ nhớ",
    "Camera & Màn hình",
    "Pin & Sạc",
    "Tiện ích",
    "Kết nối",
    "Thiết kế & Chất liệu"
  ];

  var COLOR_HEX = {
    "den": "#1f2022", "black": "#1f2022", "titan den": "#2b2b2d", "midnight": "#1e293b", "obsidian": "#18181b",
    "trang": "#f5f5f7", "white": "#f5f5f7", "titan trang": "#e8e6e1", "starlight": "#f0ebe1",
    "bac": "#d1d5db", "silver": "#d1d5db", "titan tu nhien": "#9e988f", "natural": "#9e988f",
    "xam": "#6e6e73", "gray": "#6e6e73", "grey": "#6e6e73", "graphite": "#4b4b4d",
    "vang": "#dfc28c", "gold": "#dfc28c", "titan sa mac": "#c2a288", "desert": "#c2a288",
    "cam": "#e86a2c", "orange": "#e86a2c",
    "do": "#7c1f2c", "red": "#b91c1c", "burgundy": "#6c1f2d", "do ruou": "#6c1f2d", "wine": "#6c1f2d",
    "hong": "#f2a7be", "pink": "#f2a7be", "rose": "#e5a3b0",
    "tim": "#8b78b8", "purple": "#8b78b8", "violet": "#7c5cbf", "lavender": "#c4b5fd",
    "xanh duong": "#4f86c6", "xanh": "#5c85b8", "blue": "#4f86c6", "sierra": "#9bb5ce", "ice blue": "#b8d0e8", "navy": "#1e3a5f",
    "xanh la": "#3c8c64", "green": "#3c8c64", "mint": "#8fd4b8", "xanh ngoc": "#2a9d8f", "teal": "#2a9d8f",
    "nau": "#6e4b3a", "bronze": "#8c6248", "kem": "#ece5d8", "beige": "#e4dccb"
  };

  var KEY_LABELS = {
    "os": "Hệ điều hành", "operating_system": "Hệ điều hành", "he_dieu_hanh": "Hệ điều hành",
    "chip": "Chip xử lý (CPU)", "chipset": "Chip xử lý (CPU)", "processor": "Chip xử lý (CPU)", "cpu": "Chip xử lý (CPU)",
    "cpu_speed": "Tốc độ CPU", "toc_do_cpu": "Tốc độ CPU",
    "gpu": "Chip đồ họa (GPU)", "graphics": "Chip đồ họa (GPU)",
    "ram": "RAM", "storage": "Dung lượng lưu trữ", "rom": "Dung lượng lưu trữ", "memory": "Bộ nhớ",
    "external_memory": "Thẻ nhớ ngoài", "card_slot": "Thẻ nhớ ngoài", "the_nho": "Thẻ nhớ ngoài",
    "display": "Màn hình", "screen": "Màn hình", "man_hinh": "Màn hình",
    "screen_size": "Kích thước màn hình", "panel": "Công nghệ màn hình",
    "resolution": "Độ phân giải", "refresh_rate": "Tần số quét", "brightness": "Độ sáng tối đa",
    "rear_camera": "Camera sau", "camera": "Camera sau", "main_camera": "Camera chính",
    "front_camera": "Camera trước", "selfie_camera": "Camera trước", "video": "Quay video",
    "battery": "Dung lượng pin", "pin": "Dung lượng pin",
    "charging": "Tốc độ sạc", "charge": "Tốc độ sạc", "wireless_charging": "Sạc không dây",
    "water_resistance": "Kháng nước, bụi", "ip": "Kháng nước, bụi", "ip_rating": "Kháng nước, bụi",
    "security": "Bảo mật", "audio": "Âm thanh", "features": "Tính năng đặc biệt", "ai": "Tính năng AI",
    "network": "Mạng di động", "sim": "SIM", "wifi": "Wi-Fi", "bluetooth": "Bluetooth",
    "nfc": "NFC", "usb": "Cổng kết nối", "gps": "Định vị",
    "dimensions": "Kích thước", "weight": "Trọng lượng", "material": "Chất liệu", "design": "Thiết kế"
  };

  var ICONS = {
    copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>',
    zoom: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.35-4.35"/><path d="M11 8v6M8 11h6"/></svg>',
    compare: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18"/><path d="M8 7H6a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M16 7h2a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-2"/></svg>',
    grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
    "Cấu hình & Bộ nhớ": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9" y="9" width="6" height="6" rx="1"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/></svg>',
    "Camera & Màn hình": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8a2 2 0 0 1 2-2h2l1.5-2h5L16 6h2a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8z"/><circle cx="12" cy="13" r="3.5"/></svg>',
    "Pin & Sạc": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="17" height="10" rx="2"/><path d="M22 11v2"/><path d="M11 9.5l-2.5 3h3l-1 3 3-3.5h-3l.5-2.5z" fill="currentColor" stroke="none"/></svg>',
    "Tiện ích": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9L12 3z"/></svg>',
    "Kết nối": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5a10 10 0 0 1 14 0"/><path d="M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r="1" fill="currentColor"/></svg>',
    "Thiết kế & Chất liệu": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="2" width="12" height="20" rx="3"/><path d="M10 18h4"/></svg>'
  };

  var PLACEHOLDER_IMG = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 220"><rect x="28" y="14" width="104" height="192" rx="20" fill="#2c2c2e" stroke="#525256" stroke-width="2"/><rect x="58" y="26" width="44" height="7" rx="3.5" fill="#48484a"/></svg>'
  );

  var state = {
    products: [],
    loaded: false,
    loading: false,
    callbacks: [],
    current: null,
    activeSlug: "",
    capIdx: 0,
    colorIdx: 0,
    imgIdx: 0,
    gallery: [],
    nativeCheckedSlug: ""
  };

  var viewEl = null;
  var lbEl = null;
  var lbImg = null;
  var lbPrev = null;
  var lbNext = null;

  function stripAccents(str) {
    var s = String(str || "").toLowerCase();
    try { s = s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d"); } catch (e) {}
    return s;
  }

  function slugify(str) {
    return stripAccents(str).replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  }

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function parseJsonMaybe(v) {
    if (typeof v !== "string") return v;
    var t = v.trim();
    if (!t || (t.charAt(0) !== "{" && t.charAt(0) !== "[")) return v;
    try { return JSON.parse(t); } catch (e) { return v; }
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

  function parsePriceNum(v) {
    if (typeof v === "number" && isFinite(v)) return v > 0 ? Math.round(v) : 0;
    if (!v) return 0;
    var s = stripAccents(String(v));
    var trM = s.match(/(\d+(?:[.,]\d+)?)\s*trieu/);
    if (trM) {
      var nf = parseFloat(trM[1].replace(",", "."));
      return isFinite(nf) && nf > 0 ? Math.round(nf * 1000000) : 0;
    }
    var digits = s.replace(/\D/g, "");
    if (digits.length >= 5) {
      var ni = parseInt(digits, 10);
      return isFinite(ni) && ni > 0 ? ni : 0;
    }
    return 0;
  }

  function fmtPrice(num) {
    if (!num || num <= 0) return "Đang cập nhật";
    return Math.round(num).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".") + "₫";
  }

  function normalizeImgUrl(url) {
    var u = String(url || "").trim();
    if (!u) return "";
    if (u.indexOf("http") === 0 || u.indexOf("/") === 0 || u.indexOf("data:") === 0 || u.indexOf("./") === 0) return u;
    return "./" + u;
  }

  function colorToHex(name, rawHex) {
    if (rawHex && /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(String(rawHex).trim())) return String(rawHex).trim();
    var k = stripAccents(name);
    var bestKey = "";
    for (var key in COLOR_HEX) {
      if (Object.prototype.hasOwnProperty.call(COLOR_HEX, key) && k.indexOf(key) !== -1) {
        if (key.length > bestKey.length) bestKey = key;
      }
    }
    return bestKey ? COLOR_HEX[bestKey] : "#8e8e93";
  }

  function normBrand(raw, name) {
    var b = String(raw || "").trim();
    var bl = stripAccents(b);
    var n = stripAccents(name || "");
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
    return b || "Điện thoại";
  }

  function getDetailSlug() {
    var p = (window.location.pathname || "/").toLowerCase();
    if (/login\.html|admin/i.test(p)) return "";
    var h = (window.location.hash || "").trim();
    var qIdx = h.indexOf("?");
    var base = qIdx >= 0 ? h.slice(0, qIdx) : h;
    var m = base.match(/^#(?:dien-thoai|di-dong)\/([^\/?#]+)\/?$/i);
    if (!m) return "";
    try { return decodeURIComponent(m[1]).trim(); } catch (e) { return m[1].trim(); }
  }

  function measureHeader() {
    var h = document.querySelector("header");
    var px = 64;
    if (h) {
      var r = h.getBoundingClientRect();
      if (r && r.height >= 40 && r.height <= 120) px = Math.round(r.height);
    }
    document.documentElement.style.setProperty("--tw-header-h", px + "px");
  }

  function prettyKey(k) {
    var low = String(k || "").toLowerCase().replace(/\s+/g, "_").trim();
    if (KEY_LABELS[low]) return KEY_LABELS[low];
    var clean = String(k || "").replace(/_/g, " ").trim();
    return clean ? clean.charAt(0).toUpperCase() + clean.slice(1) : "";
  }

  function categorizeKey(rawKey) {
    var k = stripAccents(rawKey);
    if (/he dieu hanh|chip|cpu|gpu|do hoa|ram|bo nho|luu tru|the nho|\bos\b|soc|npu|tien trinh/.test(k)) return "Cấu hình & Bộ nhớ";
    if (/camera|man hinh|do phan giai|tan so quet|do sang|tam nen|quay video|quay phim|selfie|mat kinh|display|screen|zoom|ois/.test(k)) return "Camera & Màn hình";
    if (/pin|sac|battery|mah|cong suat|khong day|charge/.test(k)) return "Pin & Sạc";
    if (/ket noi|mang|5g|4g|sim|wifi|wi-fi|bluetooth|gps|nfc|cong |usb|type-c|tai nghe|dinh vi/.test(k)) return "Kết nối";
    if (/thiet ke|chat lieu|kich thuoc(?! man)|trong luong|khoi luong|do mong|khung|mat lung|dimension|weight|material/.test(k)) return "Thiết kế & Chất liệu";
    return "Tiện ích";
  }

  function extractSpecGroups(raw) {
    var groupsMap = {};
    var order = [];

    function pushRow(groupName, label, val) {
      if (!label || val === undefined || val === null) return;
      var vs = String(val).trim();
      if (!vs) return;
      var gn = groupName || categorizeKey(label);
      if (!groupsMap[gn]) { groupsMap[gn] = []; order.push(gn); }
      for (var i = 0; i < groupsMap[gn].length; i++) {
        if (stripAccents(groupsMap[gn][i].label) === stripAccents(label)) return;
      }
      groupsMap[gn].push({ label: label, value: vs });
    }

    var sources = [
      parseJsonMaybe(raw.spec_groups),
      parseJsonMaybe(raw.specGroups),
      parseJsonMaybe(raw.specifications),
      parseJsonMaybe(raw.specs),
      parseJsonMaybe(raw.detail_specs)
    ];

    for (var s = 0; s < sources.length; s++) {
      var src = sources[s];
      if (!src) continue;
      if (Object.prototype.toString.call(src) === "[object Array]") {
        for (var i = 0; i < src.length; i++) {
          var item = src[i];
          if (!item || typeof item !== "object") continue;
          var subRows = item.items || item.rows || item.specs || item.fields;
          var gTitle = pickFirstStr(item, ["title", "group", "category", "name", "section"]);
          if (Object.prototype.toString.call(subRows) === "[object Array]" && gTitle) {
            for (var j = 0; j < subRows.length; j++) {
              var sr = subRows[j];
              if (!sr || typeof sr !== "object") continue;
              pushRow(gTitle, pickFirstStr(sr, ["label", "name", "key", "title"]), pickFirstStr(sr, ["value", "val", "content", "detail"]));
            }
          } else {
            var lbl = pickFirstStr(item, ["label", "name", "key", "title"]);
            var val = pickFirstStr(item, ["value", "val", "content", "detail"]);
            pushRow(pickFirstStr(item, ["group", "category"]), lbl, val);
          }
        }
      } else if (typeof src === "object") {
        for (var k in src) {
          if (!Object.prototype.hasOwnProperty.call(src, k)) continue;
          var v = src[k];
          if (v && typeof v === "object" && Object.prototype.toString.call(v) !== "[object Array]") {
            for (var sk in v) {
              if (Object.prototype.hasOwnProperty.call(v, sk)) {
                pushRow(k, prettyKey(sk), v[sk]);
              }
            }
          } else if (v !== null && v !== undefined && typeof v !== "object") {
            pushRow(null, prettyKey(k), v);
          }
        }
      }
    }

    // Bo sung cac truong top-level pho bien neu thieu
    var topFields = [
      ["os", "Hệ điều hành"], ["chip", "Chip xử lý (CPU)"], ["chipset", "Chip xử lý (CPU)"],
      ["cpu_speed", "Tốc độ CPU"], ["gpu", "Chip đồ họa (GPU)"], ["ram", "RAM"],
      ["storage", "Dung lượng lưu trữ"], ["display", "Màn hình"], ["screen", "Màn hình"],
      ["rear_camera", "Camera sau"], ["camera", "Camera sau"], ["front_camera", "Camera trước"],
      ["battery", "Dung lượng pin"], ["charging", "Tốc độ sạc"],
      ["water_resistance", "Kháng nước, bụi"], ["ip_rating", "Kháng nước, bụi"],
      ["dimensions", "Kích thước"], ["weight", "Trọng lượng"]
    ];
    for (var t = 0; t < topFields.length; t++) {
      var fv = raw[topFields[t][0]];
      if (fv !== undefined && fv !== null && String(fv).trim() !== "" && typeof fv !== "object") {
        pushRow(null, topFields[t][1], fv);
      }
    }

    var groups = [];
    for (var o = 0; o < order.length; o++) {
      var name = order[o];
      groups.push({ title: name, rows: groupsMap[name] });
    }
    groups.sort(function (a, b) {
      var ia = GROUP_ORDER.indexOf(a.title);
      var ib = GROUP_ORDER.indexOf(b.title);
      if (ia !== -1 && ib !== -1) return ia - ib;
      if (ia !== -1) return -1;
      if (ib !== -1) return 1;
      return 0;
    });
    return groups;
  }

  function countSpecRows(groups) {
    var n = 0;
    for (var i = 0; i < (groups || []).length; i++) n += (groups[i].rows || []).length;
    return n;
  }

  function normalizeProduct(raw, idx) {
    if (!raw || typeof raw !== "object") return null;
    var name = pickFirstStr(raw, ["name", "title", "model", "product_name"]);
    if (!name) return null;
    var brand = normBrand(pickFirstStr(raw, ["brand", "manufacturer", "hang"]), name);
    var id = pickFirstStr(raw, ["id", "slug", "sku"]) || slugify(name + "-" + idx);
    var slug = pickFirstStr(raw, ["slug"]) || slugify(name);
    var series = pickFirstStr(raw, ["series", "line", "product_line"]);

    var gallery = [];
    function addImg(u) {
      var nu = normalizeImgUrl(u);
      if (nu && gallery.indexOf(nu) === -1) gallery.push(nu);
    }
    addImg(pickFirstStr(raw, ["image", "thumbnail", "img", "image_url", "cover"]));
    var rawImgs = parseJsonMaybe(raw.images || raw.gallery);
    if (Object.prototype.toString.call(rawImgs) === "[object Array]") {
      for (var ii = 0; ii < rawImgs.length; ii++) {
        var entry = rawImgs[ii];
        if (typeof entry === "string") addImg(entry);
        else if (entry && typeof entry === "object") addImg(pickFirstStr(entry, ["url", "src", "image"]));
      }
    }

    var basePrice = parsePriceNum(raw.price !== undefined ? raw.price : (raw.sale_price !== undefined ? raw.sale_price : raw.price_vnd));
    var baseOld = parsePriceNum(raw.original_price || raw.old_price || raw.list_price || raw.price_old || raw.compare_price || raw.market_price);
    var rawDiscount = parseFloat(String(raw.discount || raw.discount_percent || "").replace(/[^\d.]/g, "")) || 0;

    var rawVars = parseJsonMaybe(raw.variants || raw.storage_options || raw.capacities || raw.options);
    var variants = [];
    if (Object.prototype.toString.call(rawVars) === "[object Array]") {
      for (var vi = 0; vi < rawVars.length; vi++) {
        var vo = rawVars[vi];
        if (!vo) continue;
        if (typeof vo === "string") {
          variants.push({ label: vo.trim(), price: basePrice, oldPrice: baseOld, discount: rawDiscount, image: "" });
        } else if (typeof vo === "object") {
          var vLbl = pickFirstStr(vo, ["label", "name", "storage", "capacity", "rom", "config", "variant"]);
          if (!vLbl && vo.ram && vo.storage) vLbl = vo.ram + " / " + vo.storage;
          if (!vLbl) continue;
          var vp = parsePriceNum(vo.price !== undefined ? vo.price : vo.sale_price);
          var vOld = parsePriceNum(vo.original_price || vo.old_price || vo.list_price || vo.price_old);
          var vDisc = parseFloat(String(vo.discount || vo.discount_percent || "").replace(/[^\d.]/g, "")) || 0;
          variants.push({
            label: vLbl,
            price: vp > 0 ? vp : basePrice,
            oldPrice: vOld > 0 ? vOld : (vp === basePrice || !vp ? baseOld : 0),
            discount: vDisc || (vp === basePrice || !vp ? rawDiscount : 0),
            image: normalizeImgUrl(pickFirstStr(vo, ["image", "img", "url"]))
          });
        }
      }
    }

    var rawColors = parseJsonMaybe(raw.colors || raw.color_options || raw.swatches || raw.color_variants);
    var colors = [];
    if (Object.prototype.toString.call(rawColors) === "[object Array]") {
      for (var ci = 0; ci < rawColors.length; ci++) {
        var co = rawColors[ci];
        if (!co) continue;
        if (typeof co === "string") {
          colors.push({ name: co.trim(), hex: colorToHex(co, ""), image: "" });
        } else if (typeof co === "object") {
          var cn = pickFirstStr(co, ["name", "label", "color", "title"]);
          var ch = pickFirstStr(co, ["hex", "code", "swatch", "value"]);
          var cImg = normalizeImgUrl(pickFirstStr(co, ["image", "img", "url", "src"]));
          if (cImg) addImg(cImg);
          colors.push({ name: cn || "Mặc định", hex: colorToHex(cn, ch), image: cImg });
        }
      }
    }

    if (!gallery.length) gallery.push(PLACEHOLDER_IMG);

    var rating = pickFirstStr(raw, ["rating", "stars", "score"]);
    var sold = pickFirstStr(raw, ["sold", "sold_count", "sales", "da_ban"]);

    return {
      id: id,
      slug: slug,
      name: name,
      brand: brand,
      series: series,
      image: gallery[0],
      gallery: gallery,
      price: basePrice,
      oldPrice: baseOld,
      discount: rawDiscount,
      rating: rating,
      sold: sold,
      variants: variants,
      colors: colors,
      specGroups: extractSpecGroups(raw)
    };
  }

  function extractArray(payload) {
    if (!payload) return null;
    if (Object.prototype.toString.call(payload) === "[object Array]") return payload;
    if (typeof payload === "object") {
      if (Object.prototype.toString.call(payload.products) === "[object Array]") return payload.products;
      if (Object.prototype.toString.call(payload.data) === "[object Array]") return payload.data;
      if (Object.prototype.toString.call(payload.items) === "[object Array]") return payload.items;
    }
    return null;
  }

  function finalize(rawList) {
    var out = [];
    var seen = {};
    for (var i = 0; i < rawList.length; i++) {
      var p = normalizeProduct(rawList[i], i);
      if (!p || seen[p.id]) continue;
      seen[p.id] = true;
      out.push(p);
    }
    state.products = out;
    state.loaded = true;
    state.loading = false;
    var cbs = state.callbacks.slice();
    state.callbacks = [];
    for (var k = 0; k < cbs.length; k++) { try { cbs[k](); } catch (e) {} }
  }

  function ensureProducts(cb) {
    if (state.loaded) { if (cb) cb(); return; }
    if (cb) state.callbacks.push(cb);
    if (state.loading) return;
    state.loading = true;

    var wins = [window.__TW_PRODUCTS__, window.ALL_PRODUCTS, window.products, window.catalogProducts];
    for (var i = 0; i < wins.length; i++) {
      var arr = extractArray(wins[i]);
      if (arr && arr.length > 0) { finalize(arr); return; }
    }

    if (typeof window.fetch === "function") {
      window.fetch("./data/products.json", { cache: "no-cache" })
        .then(function (r) { return r && r.ok ? r.json() : []; })
        .then(function (j) { finalize(extractArray(j) || []); })
        .catch(function () { finalize([]); });
    } else {
      finalize([]);
    }
  }

  function findProduct(slug) {
    var target = stripAccents(slug);
    for (var i = 0; i < state.products.length; i++) {
      var p = state.products[i];
      if (stripAccents(p.slug) === target || stripAccents(p.id) === target || slugify(p.name) === target) return p;
    }
    return null;
  }

  /* Tu dong do mau nen anh (cung nguon) de khung anh luon sang trong tren nen #3e3e3f */
  function classifyStageBg(imgEl, stageEl) {
    stageEl.classList.remove("is-transparent", "is-dark-bg", "is-light-bg");
    var src = imgEl.getAttribute("src") || "";
    if (/^data:image\/svg/i.test(src)) {
      stageEl.classList.add("is-transparent");
      return;
    }
    try {
      var url = new URL(imgEl.src, window.location.href);
      if (url.origin !== window.location.origin) {
        stageEl.classList.add("is-dark-bg");
        return;
      }
      if (!imgEl.naturalWidth || !imgEl.naturalHeight) {
        stageEl.classList.add("is-dark-bg");
        return;
      }
      var c = document.createElement("canvas");
      c.width = 24;
      c.height = 24;
      var ctx = c.getContext("2d");
      if (!ctx) { stageEl.classList.add("is-dark-bg"); return; }
      ctx.drawImage(imgEl, 0, 0, 24, 24);
      var pts = [[1,1],[22,1],[1,22],[22,22],[12,1],[12,22],[1,12],[22,12]];
      var sumA = 0, sumL = 0;
      for (var i = 0; i < pts.length; i++) {
        var d = ctx.getImageData(pts[i][0], pts[i][1], 1, 1).data;
        sumA += d[3];
        sumL += (0.299 * d[0] + 0.587 * d[1] + 0.114 * d[2]);
      }
      var avgA = sumA / pts.length;
      var avgL = sumL / pts.length;
      if (avgA < 190) stageEl.classList.add("is-transparent");
      else if (avgL >= 225) stageEl.classList.add("is-light-bg");
      else stageEl.classList.add("is-dark-bg");
    } catch (e) {
      stageEl.classList.add("is-dark-bg");
    }
  }

  /* Bo sung specs/rating/sold tu DOM goc (an) neu richer hon JSON parse */
  function readNativeDomFallback(prod) {
    if (!prod || state.nativeCheckedSlug === prod.slug) return false;
    var mainEl = document.querySelector("main");
    if (!mainEl) return false;
    var children = mainEl.children;
    var nativeRoot = null;
    for (var i = 0; i < children.length; i++) {
      var ch = children[i];
      if (ch.id === "tw-tz-detail-view" || ch.id === "tw-dc-view" || ch.id === "tw-mi-compare-view") continue;
      if (ch.textContent && stripAccents(ch.textContent).indexOf(stripAccents(prod.name)) !== -1) {
        nativeRoot = ch;
        break;
      }
    }
    if (!nativeRoot) return false;
    state.nativeCheckedSlug = prod.slug;

    var changed = false;
    var fullTxt = nativeRoot.textContent || "";

    if (!prod.rating) {
      var rm = fullTxt.match(/★\s*(\d+(?:[.,]\d+)?)/);
      if (rm) { prod.rating = rm[1]; changed = true; }
    }
    if (!prod.sold) {
      var sm = fullTxt.match(/Đã bán\s*([\d.,]+k?)/i);
      if (sm) { prod.sold = sm[1]; changed = true; }
    }
    if (!prod.oldPrice && prod.price > 0) {
      var om = fullTxt.match(/(\d{1,3}(?:\.\d{3}){2,3})\s*₫\s*(\d{1,3}(?:\.\d{3}){2,3})\s*₫/);
      if (om) {
        var p1 = parsePriceNum(om[1]);
        var p2 = parsePriceNum(om[2]);
        if (p2 > p1 && p1 === prod.price) { prod.oldPrice = p2; changed = true; }
      }
    }

    // Quet cac nhom thong so co tieu de GROUP_ORDER
    var foundGroups = [];
    var headings = nativeRoot.querySelectorAll("h2, h3, h4");
    for (var h = 0; h < headings.length; h++) {
      var ht = (headings[h].textContent || "").replace(/\s+/g, " ").trim();
      if (GROUP_ORDER.indexOf(ht) === -1) continue;
      var box = headings[h].parentElement;
      if (!box) continue;
      var rows = [];
      var trs = box.querySelectorAll("tr");
      if (trs.length) {
        for (var r = 0; r < trs.length; r++) {
          var cells = trs[r].querySelectorAll("th, td");
          if (cells.length >= 2) {
            var k1 = (cells[0].textContent || "").trim();
            var v1 = (cells[1].textContent || "").trim();
            if (k1 && v1) rows.push({ label: k1, value: v1 });
          }
        }
      } else {
        var candRows = box.querySelectorAll("div > div, li");
        for (var cr = 0; cr < candRows.length; cr++) {
          var kids = candRows[cr].children;
          if (kids && kids.length === 2) {
            var k2 = (kids[0].textContent || "").trim();
            var v2 = (kids[1].textContent || "").trim();
            if (k2 && v2 && k2.length < 48 && k2 !== v2 && k2 !== ht) {
              var dup = false;
              for (var d = 0; d < rows.length; d++) { if (rows[d].label === k2) { dup = true; break; } }
              if (!dup) rows.push({ label: k2, value: v2 });
            }
          }
        }
      }
      if (rows.length) foundGroups.push({ title: ht, rows: rows });
    }

    if (countSpecRows(foundGroups) > countSpecRows(prod.specGroups)) {
      prod.specGroups = foundGroups;
      changed = true;
    }

    return changed;
  }

  function findHighlightVal(prod, patterns) {
    for (var g = 0; g < (prod.specGroups || []).length; g++) {
      var rows = prod.specGroups[g].rows || [];
      for (var r = 0; r < rows.length; r++) {
        var kl = stripAccents(rows[r].label);
        for (var p = 0; p < patterns.length; p++) {
          if (patterns[p].test(kl) && rows[r].value) return rows[r].value;
        }
      }
    }
    return "";
  }

  function copyUrl(btn) {
    var url = window.location.href;
    function done() {
      btn.classList.add("is-copied");
      btn.innerHTML = ICONS.check + '<span class="tw-tz-copy-text">Đã sao chép</span>';
      setTimeout(function () {
        btn.classList.remove("is-copied");
        btn.innerHTML = ICONS.copy + '<span class="tw-tz-copy-text">Sao chép liên kết</span>';
      }, 1800);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(done).catch(function () {
        fallbackCopy(url); done();
      });
    } else {
      fallbackCopy(url); done();
    }
  }

  function fallbackCopy(text) {
    try {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    } catch (e) {}
  }

  function buildLightbox() {
    if (lbEl) return;
    lbEl = el("div");
    lbEl.id = "tw-tz-lightbox";
    lbEl.setAttribute("role", "dialog");
    lbEl.setAttribute("aria-modal", "true");
    lbEl.addEventListener("click", function (ev) {
      if (ev.target === lbEl) closeLightbox();
    });

    lbImg = el("img", "tw-tz-lb-img");
    lbImg.alt = "";
    lbEl.appendChild(lbImg);

    var cls = el("button", "tw-tz-lb-close", "×");
    cls.type = "button";
    cls.setAttribute("aria-label", "Đóng ảnh phóng to");
    cls.addEventListener("click", closeLightbox);
    lbEl.appendChild(cls);

    lbPrev = el("button", "tw-tz-lb-nav is-prev", "‹");
    lbPrev.type = "button";
    lbPrev.addEventListener("click", function () { stepGallery(-1); });
    lbEl.appendChild(lbPrev);

    lbNext = el("button", "tw-tz-lb-nav is-next", "›");
    lbNext.type = "button";
    lbNext.addEventListener("click", function () { stepGallery(1); });
    lbEl.appendChild(lbNext);

    document.body.appendChild(lbEl);
  }

  function openLightbox() {
    buildLightbox();
    if (!state.gallery.length) return;
    lbImg.src = state.gallery[state.imgIdx] || state.gallery[0];
    var multi = state.gallery.length > 1;
    lbPrev.style.display = multi ? "inline-flex" : "none";
    lbNext.style.display = multi ? "inline-flex" : "none";
    lbEl.classList.add("is-open");
  }

  function closeLightbox() {
    if (lbEl) lbEl.classList.remove("is-open");
  }

  function stepGallery(delta) {
    if (!state.gallery.length) return;
    state.imgIdx = (state.imgIdx + delta + state.gallery.length) % state.gallery.length;
    if (lbImg) lbImg.src = state.gallery[state.imgIdx];
    var mainImg = viewEl ? viewEl.querySelector(".tw-tz-main-img") : null;
    var stage = viewEl ? viewEl.querySelector(".tw-tz-stage") : null;
    if (mainImg && stage) {
      mainImg.src = state.gallery[state.imgIdx];
      syncThumbsActive();
    }
  }

  function syncThumbsActive() {
    if (!viewEl) return;
    var ths = viewEl.querySelectorAll(".tw-tz-thumb");
    for (var i = 0; i < ths.length; i++) {
      if (i === state.imgIdx) ths[i].classList.add("is-active");
      else ths[i].classList.remove("is-active");
    }
  }

  function ensureShell() {
    if (viewEl) return;
    viewEl = el("section");
    viewEl.id = "tw-tz-detail-view";
    viewEl.setAttribute("aria-label", "Chi tiết sản phẩm");

    var mainEl = document.querySelector("main");
    if (mainEl) mainEl.appendChild(viewEl);
    else {
      var headerEl = document.querySelector("header");
      if (headerEl && headerEl.parentNode) headerEl.parentNode.insertBefore(viewEl, headerEl.nextSibling);
      else document.body.appendChild(viewEl);
    }
  }

  function renderView() {
    ensureShell();
    var p = state.current;
    if (!p) {
      viewEl.innerHTML = "";
      var ew = el("div", "tw-tz-wrap");
      ew.appendChild(el("div", "tw-tz-empty", state.loaded ? "Không tìm thấy thông tin sản phẩm này." : "Đang tải thông tin sản phẩm..."));
      viewEl.appendChild(ew);
      return;
    }

    var activeVar = (p.variants && p.variants[state.capIdx]) ? p.variants[state.capIdx] : null;
    var activeColor = (p.colors && p.colors[state.colorIdx]) ? p.colors[state.colorIdx] : null;

    var activePrice = activeVar && activeVar.price > 0 ? activeVar.price : p.price;
    var activeOld = activeVar && activeVar.oldPrice > 0 ? activeVar.oldPrice : (activePrice === p.price ? p.oldPrice : 0);
    var activeDisc = activeVar && activeVar.discount > 0 ? Math.round(activeVar.discount) : (activeOld > activePrice && activePrice > 0 ? Math.round((1 - activePrice / activeOld) * 100) : Math.round(p.discount || 0));

    var displayTitle = p.name;
    if (activeVar && activeVar.label) {
      var cleanCap = activeVar.label.replace(/\s+/g, "");
      if (stripAccents(p.name).indexOf(stripAccents(cleanCap)) === -1) {
        displayTitle = p.name + " " + cleanCap;
      }
    }

    var wrap = el("div", "tw-tz-wrap");

    // 1) Topbar: Breadcrumb + Sao chep lien ket
    var topbar = el("div", "tw-tz-topbar");
    var bc = el("nav", "tw-tz-bc");
    bc.setAttribute("aria-label", "Đường dẫn");

    var backAll = el("a", "", "‹ Di động");
    backAll.href = "#dien-thoai";
    bc.appendChild(backAll);
    bc.appendChild(el("span", "tw-tz-bc-sep", "/"));

    var brandLink = el("a", "", p.brand);
    brandLink.href = "#dien-thoai?hang=" + encodeURIComponent(p.brand);
    bc.appendChild(brandLink);

    if (p.series && stripAccents(p.series) !== stripAccents(p.brand)) {
      bc.appendChild(el("span", "tw-tz-bc-sep", "/"));
      bc.appendChild(el("span", "", p.series));
    }
    bc.appendChild(el("span", "tw-tz-bc-sep", "/"));
    bc.appendChild(el("span", "tw-tz-bc-cur", p.name));
    topbar.appendChild(bc);

    var copyBtn = el("button", "tw-tz-copy-btn");
    copyBtn.type = "button";
    copyBtn.innerHTML = ICONS.copy + '<span class="tw-tz-copy-text">Sao chép liên kết</span>';
    copyBtn.addEventListener("click", function () { copyUrl(copyBtn); });
    topbar.appendChild(copyBtn);
    wrap.appendChild(topbar);

    // 2) Hero 2 cot TopZone
    var hero = el("div", "tw-tz-hero");

    // Cot trai: Gallery
    var galCol = el("div", "tw-tz-gallery");
    var stage = el("div", "tw-tz-stage is-dark-bg");
    var curImgUrl = state.gallery[state.imgIdx] || p.image;
    var mainImg = el("img", "tw-tz-main-img");
    mainImg.alt = displayTitle;
    mainImg.decoding = "async";
    mainImg.addEventListener("load", function () { classifyStageBg(mainImg, stage); });
    mainImg.addEventListener("error", function () {
      if (this.src !== PLACEHOLDER_IMG) { this.src = PLACEHOLDER_IMG; }
    });
    mainImg.src = curImgUrl;
    if (mainImg.complete && mainImg.naturalWidth) classifyStageBg(mainImg, stage);

    stage.addEventListener("click", openLightbox);
    stage.appendChild(mainImg);

    var zBtn = el("button", "tw-tz-zoom-btn");
    zBtn.type = "button";
    zBtn.setAttribute("aria-label", "Phóng to ảnh");
    zBtn.innerHTML = ICONS.zoom;
    zBtn.addEventListener("click", function (ev) { ev.stopPropagation(); openLightbox(); });
    stage.appendChild(zBtn);
    galCol.appendChild(stage);

    if (state.gallery.length > 1) {
      var thumbs = el("div", "tw-tz-thumbs");
      for (var ti = 0; ti < state.gallery.length; ti++) {
        (function (idx) {
          var tb = el("button", "tw-tz-thumb" + (idx === state.imgIdx ? " is-active" : ""));
          tb.type = "button";
          tb.setAttribute("aria-label", "Xem ảnh " + (idx + 1));
          var tim = document.createElement("img");
          tim.src = state.gallery[idx];
          tim.alt = p.name + " " + (idx + 1);
          tim.loading = "lazy";
          tb.appendChild(tim);
          tb.addEventListener("click", function () {
            state.imgIdx = idx;
            mainImg.src = state.gallery[idx];
            syncThumbsActive();
          });
          thumbs.appendChild(tb);
        })(ti);
      }
      galCol.appendChild(thumbs);
    }
    hero.appendChild(galCol);

    // Cot phai: Info panel (KHONG co pill Qua Tang VIP)
    var info = el("div", "tw-tz-info");
    info.appendChild(el("span", "tw-tz-brand-tag", p.brand));
    info.appendChild(el("h1", "tw-tz-title", displayTitle));
    info.appendChild(el("p", "tw-tz-source", "Nguồn giá: Tổng hợp · Giá tham khảo tại Việt Nam"));

    var pRow = el("div", "tw-tz-price-row");
    pRow.appendChild(el("span", "tw-tz-price-now", fmtPrice(activePrice)));
    if (activeOld > activePrice && activePrice > 0) {
      pRow.appendChild(el("span", "tw-tz-price-old", fmtPrice(activeOld)));
    }
    if (activeDisc > 0 && activePrice > 0) {
      pRow.appendChild(el("span", "tw-tz-discount", "-" + activeDisc + "%"));
    }
    info.appendChild(pRow);

    if (p.rating || p.sold) {
      var meta = el("div", "tw-tz-meta-line");
      if (p.rating) meta.appendChild(el("span", "tw-tz-star", "★ " + p.rating));
      if (p.rating && p.sold) meta.appendChild(el("span", "", "·"));
      if (p.sold) meta.appendChild(el("span", "", "Đã bán " + p.sold));
      info.appendChild(meta);
    }

    // Dung luong
    if (p.variants && p.variants.length) {
      var vBlk = el("div", "tw-tz-option-block");
      vBlk.appendChild(el("span", "tw-tz-option-label", "Dung lượng"));
      var vWrap = el("div", "tw-tz-capacities");
      for (var vi = 0; vi < p.variants.length; vi++) {
        (function (idx) {
          var vo = p.variants[idx];
          var vb = el("button", "tw-tz-cap-btn" + (idx === state.capIdx ? " is-active" : ""), vo.label);
          vb.type = "button";
          vb.addEventListener("click", function () {
            state.capIdx = idx;
            if (vo.image) {
              var found = state.gallery.indexOf(vo.image);
              if (found !== -1) state.imgIdx = found;
            }
            renderView();
          });
          vWrap.appendChild(vb);
        })(vi);
      }
      vBlk.appendChild(vWrap);
      info.appendChild(vBlk);
    }

    // Mau sac
    if (p.colors && p.colors.length) {
      var cBlk = el("div", "tw-tz-option-block");
      var cLbl = el("span", "tw-tz-option-label");
      cLbl.appendChild(document.createTextNode("Màu: "));
      cLbl.appendChild(el("strong", "", activeColor ? activeColor.name : p.colors[0].name));
      cBlk.appendChild(cLbl);

      var cWrap = el("div", "tw-tz-colors");
      for (var ci = 0; ci < p.colors.length; ci++) {
        (function (idx) {
          var co = p.colors[idx];
          var cb = el("button", "tw-tz-color-btn" + (idx === state.colorIdx ? " is-active" : ""));
          cb.type = "button";
          cb.title = co.name;
          cb.setAttribute("aria-label", "Màu " + co.name);
          var dot = el("span", "tw-tz-color-dot");
          dot.style.backgroundColor = co.hex;
          cb.appendChild(dot);
          cb.addEventListener("click", function () {
            state.colorIdx = idx;
            if (co.image) {
              var fi = state.gallery.indexOf(co.image);
              if (fi !== -1) state.imgIdx = fi;
            }
            renderView();
          });
          cWrap.appendChild(cb);
        })(ci);
      }
      cBlk.appendChild(cWrap);
      info.appendChild(cBlk);
    }

    // Nut hanh dong
    var acts = el("div", "tw-tz-actions");
    var cmpLink = el("a", "tw-tz-btn-primary");
    cmpLink.href = "#so-sanh?ids=" + encodeURIComponent(p.slug);
    cmpLink.innerHTML = ICONS.compare + "<span>So sánh máy này</span>";
    acts.appendChild(cmpLink);

    var moreBrand = el("a", "tw-tz-btn-secondary");
    moreBrand.href = "#dien-thoai?hang=" + encodeURIComponent(p.brand);
    moreBrand.innerHTML = ICONS.grid + "<span>Xem thêm " + p.brand + "</span>";
    acts.appendChild(moreBrand);
    info.appendChild(acts);

    // 4 o diem noi bat nhanh
    var hlDefs = [
      { k: "Chip xử lý", v: findHighlightVal(p, [/chip/, /cpu/, /bo xu ly/]) },
      { k: "Màn hình", v: findHighlightVal(p, [/man hinh/, /kich thuoc man/, /cong nghe man/]) },
      { k: "Camera sau", v: findHighlightVal(p, [/camera sau/, /camera chinh/]) },
      { k: "Pin & Sạc", v: findHighlightVal(p, [/dung luong pin/, /^pin/, /toc do sac/]) }
    ];
    var validHl = [];
    for (var hi = 0; hi < hlDefs.length; hi++) {
      if (hlDefs[hi].v) validHl.push(hlDefs[hi]);
    }
    if (validHl.length) {
      var hlGrid = el("div", "tw-tz-highlights");
      for (var hj = 0; hj < validHl.length; hj++) {
        var box = el("div", "tw-tz-hl-item");
        box.appendChild(el("span", "tw-tz-hl-k", validHl[hj].k));
        box.appendChild(el("span", "tw-tz-hl-v", validHl[hj].v));
        hlGrid.appendChild(box);
      }
      info.appendChild(hlGrid);
    }

    hero.appendChild(info);
    wrap.appendChild(hero);

    // 3) Bang thong so ky thuat theo tab
    if (p.specGroups && p.specGroups.length) {
      var sec = el("section", "tw-tz-specs-section");
      sec.appendChild(el("h2", "tw-tz-specs-heading", "Thông số kỹ thuật"));

      var tabs = el("div", "tw-tz-tabs");
      var tabBtns = [];
      var grpNodes = [];

      for (var g = 0; g < p.specGroups.length; g++) {
        (function (grp, idx) {
          var tBtn = el("button", "tw-tz-tab-btn" + (idx === 0 ? " is-active" : ""), grp.title);
          tBtn.type = "button";
          tBtn.addEventListener("click", function () {
            for (var x = 0; x < tabBtns.length; x++) tabBtns[x].classList.remove("is-active");
            tBtn.classList.add("is-active");
            if (grpNodes[idx] && grpNodes[idx].scrollIntoView) {
              grpNodes[idx].scrollIntoView({ behavior: "smooth", block: "start" });
            }
          });
          tabs.appendChild(tBtn);
          tabBtns.push(tBtn);
        })(p.specGroups[g], g);
      }
      sec.appendChild(tabs);

      for (var gi = 0; gi < p.specGroups.length; gi++) {
        var grp = p.specGroups[gi];
        var gEl = el("div", "tw-tz-spec-group");
        gEl.id = "tw-tz-spec-" + gi;

        var gHead = el("h3", "tw-tz-spec-ghead");
        gHead.innerHTML = (ICONS[grp.title] || ICONS["Tiện ích"]) + "<span>" + grp.title + "</span>";
        gEl.appendChild(gHead);

        var tbl = el("div", "tw-tz-spec-table");
        for (var r = 0; r < grp.rows.length; r++) {
          var rowEl = el("div", "tw-tz-spec-row");
          rowEl.appendChild(el("div", "tw-tz-spec-k", grp.rows[r].label));
          rowEl.appendChild(el("div", "tw-tz-spec-v", grp.rows[r].value));
          tbl.appendChild(rowEl);
        }
        gEl.appendChild(tbl);
        sec.appendChild(gEl);
        grpNodes.push(gEl);
      }

      wrap.appendChild(sec);
    }

    viewEl.innerHTML = "";
    viewEl.appendChild(wrap);
  }

  function openForSlug(slug) {
    ensureShell();
    measureHeader();
    document.body.classList.add("tw-tz-detail-active");
    if (state.activeSlug !== slug) {
      state.activeSlug = slug;
      state.capIdx = 0;
      state.colorIdx = 0;
      state.imgIdx = 0;
      state.nativeCheckedSlug = "";
      if (window.scrollTo) window.scrollTo(0, 0);
    }
    renderView();

    ensureProducts(function () {
      if (getDetailSlug() !== slug) return;
      var p = findProduct(slug);
      state.current = p;
      state.gallery = p ? p.gallery.slice() : [];
      renderView();

      // Kiem tra bo sung tu DOM goc (an) neu co nhieu thong so hon
      if (p) {
        setTimeout(function () {
          if (getDetailSlug() !== slug || !state.current) return;
          if (readNativeDomFallback(state.current)) renderView();
        }, 160);
        setTimeout(function () {
          if (getDetailSlug() !== slug || !state.current) return;
          state.nativeCheckedSlug = "";
          if (readNativeDomFallback(state.current)) renderView();
        }, 520);
      }
    });
  }

  function closeDetail() {
    document.body.classList.remove("tw-tz-detail-active");
    closeLightbox();
    state.activeSlug = "";
  }

  function syncRoute() {
    var slug = getDetailSlug();
    if (slug) openForSlug(slug);
    else closeDetail();
  }

  function boot() {
    measureHeader();
    syncRoute();
    window.addEventListener("hashchange", syncRoute);
    window.addEventListener("resize", measureHeader, { passive: true });
    document.addEventListener("keydown", function (ev) {
      if (!lbEl || !lbEl.classList.contains("is-open")) return;
      if (ev.key === "Escape") closeLightbox();
      else if (ev.key === "ArrowLeft") stepGallery(-1);
      else if (ev.key === "ArrowRight") stepGallery(1);
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();