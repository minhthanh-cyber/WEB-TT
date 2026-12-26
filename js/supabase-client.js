/**
 * THANH WIND (WEB-TT) — SUPABASE CLIENT & API HELPERS
 *
 * - An toàn cho web tĩnh (HTML/CSS/JS thuần), không cần bundler.
 * - Tự động nhận biết khi `js/supabase-config.js` còn để placeholder để fallback
 *   mượt mà sang `data/products.json` mà không làm lỗi giao diện khách.
 * - TUYỆT ĐỐI không truy vấn công khai cột `email` của bảng `profiles`.
 */
(function (window) {
  "use strict";

  const SDK_CDN_URL =
    "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js";

  const REVIEW_CATEGORIES = {
    general: "Góp ý chung",
    ui_ux: "Giao diện & trải nghiệm",
    specs_accuracy: "Độ chính xác thông số",
    price_data: "Dữ liệu giá tham khảo",
    feature_request: "Đề xuất tính năng mới",
  };

  let clientInstance = null;
  let sdkLoadPromise = null;

  function getConfig() {
    const cfg = window.SUPABASE_CONFIG || {};
    return {
      url: String(cfg.url || "").trim().replace(/\/+$/, ""),
      anonKey: String(cfg.anonKey || "").trim(),
      oauthRedirectPath: String(cfg.oauthRedirectPath || "/account.html"),
    };
  }

  function isConfigured() {
    const { url, anonKey } = getConfig();
    if (!url || !anonKey) return false;
    if (/YOUR_SUPABASE_URL/i.test(url) || /YOUR_SUPABASE_ANON_KEY/i.test(anonKey)) {
      return false;
    }
    if (!/^https:\/\//i.test(url)) return false;
    return true;
  }

  function loadSdkScript() {
    if (window.supabase && typeof window.supabase.createClient === "function") {
      return Promise.resolve(window.supabase);
    }
    if (sdkLoadPromise) return sdkLoadPromise;

    sdkLoadPromise = new Promise((resolve, reject) => {
      const existing = document.querySelector(`script[src="${SDK_CDN_URL}"]`);
      if (existing) {
        existing.addEventListener("load", () => resolve(window.supabase), { once: true });
        existing.addEventListener("error", () => reject(new Error("Không tải được SDK Supabase.")), { once: true });
        return;
      }
      const script = document.createElement("script");
      script.src = SDK_CDN_URL;
      script.async = true;
      script.crossOrigin = "anonymous";
      script.onload = () => {
        if (window.supabase && typeof window.supabase.createClient === "function") {
          resolve(window.supabase);
        } else {
          reject(new Error("SDK Supabase tải xong nhưng thiếu createClient."));
        }
      };
      script.onerror = () => reject(new Error("Không tải được @supabase/supabase-js từ CDN."));
      document.head.appendChild(script);
    });

    return sdkLoadPromise;
  }

  async function getClient() {
    if (!isConfigured()) return null;
    if (clientInstance) return clientInstance;

    const lib = await loadSdkScript();
    const { url, anonKey } = getConfig();
    clientInstance = lib.createClient(url, anonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    });
    return clientInstance;
  }

  function requireClient(client) {
    if (!client) {
      throw new Error(
        "Chưa cấu hình Supabase. Hãy điền SUPABASE_URL và SUPABASE_ANON_KEY vào file js/supabase-config.js.",
      );
    }
    return client;
  }

  function mapDbRowToProduct(row) {
    if (!row || typeof row !== "object") return null;
    const meta = row.meta && typeof row.meta === "object" ? row.meta : {};
    return {
      id: row.id,
      name: row.name,
      brand: row.brand,
      series: row.series || meta.series || undefined,
      badge: row.badge || undefined,
      image: row.image || "",
      highlights: Array.isArray(row.highlights) ? row.highlights : [],
      variants: Array.isArray(row.variants) ? row.variants : [],
      specs: row.specs && typeof row.specs === "object" ? row.specs : {},
      colors: Array.isArray(row.colors) ? row.colors : [],
      rating: row.rating !== null && row.rating !== undefined ? Number(row.rating) : undefined,
      sold: row.sold || undefined,
      priceSource: row.price_source || undefined,
      variantType: row.variant_type || undefined,
      variantLabel: row.variant_label || undefined,
      releaseDate: row.release_date || undefined,
      specsSource: meta.specsSource,
      specsUpdatedAt: meta.specsUpdatedAt,
      canonicalKey: meta.canonicalKey,
      canonicalSource: meta.canonicalSource,
      releaseYear: meta.releaseYear,
      isNew2026: meta.isNew2026,
      note: meta.note,
      verifiedNote: meta.verifiedNote,
      _isPublished: row.is_published !== false,
      _isLegacy: Boolean(row.is_legacy),
      _sortOrder: Number(row.sort_order || 0),
    };
  }

  function mapProductFormToRow(payload) {
    const meta = payload.meta && typeof payload.meta === "object" ? payload.meta : {};
    const ratingRaw = payload.rating;
    const ratingVal =
      ratingRaw === "" || ratingRaw === null || ratingRaw === undefined
        ? null
        : Number(ratingRaw);

    return {
      id: String(payload.id || "").trim(),
      name: String(payload.name || "").trim(),
      brand: String(payload.brand || "").trim(),
      series: payload.series ? String(payload.series).trim() : null,
      badge: payload.badge ? String(payload.badge).trim() : null,
      image: payload.image ? String(payload.image).trim() : null,
      highlights: Array.isArray(payload.highlights) ? payload.highlights : [],
      variants: Array.isArray(payload.variants) ? payload.variants : [],
      specs: payload.specs && typeof payload.specs === "object" ? payload.specs : {},
      colors: Array.isArray(payload.colors) ? payload.colors : [],
      rating: Number.isFinite(ratingVal) ? ratingVal : null,
      sold: payload.sold ? String(payload.sold).trim() : null,
      price_source: payload.price_source ? String(payload.price_source).trim() : null,
      variant_type: payload.variant_type ? String(payload.variant_type).trim() : null,
      variant_label: payload.variant_label ? String(payload.variant_label).trim() : null,
      release_date: payload.release_date ? String(payload.release_date).trim() : null,
      meta,
      is_published: payload.is_published !== false,
      is_legacy: Boolean(payload.is_legacy),
      sort_order: Number.isFinite(Number(payload.sort_order)) ? Number(payload.sort_order) : 0,
    };
  }

  function sanitizeNextPath(rawNext, fallback = "/account.html") {
    if (!rawNext) return fallback;
    const str = String(rawNext).trim();
    if (!str.startsWith("/") || str.startsWith("//")) return fallback;
    if (/^\/admin/i.test(str)) return fallback;
    return str;
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatDateTime(iso) {
    if (!iso) return "";
    try {
      return new Date(iso).toLocaleString("vi-VN", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return String(iso);
    }
  }

  function renderStars(rating) {
    const n = Math.max(0, Math.min(5, Math.round(Number(rating) || 0)));
    return "★".repeat(n) + "☆".repeat(5 - n);
  }

  // ---------------------------- AUTH & PROFILES ----------------------------

  async function getSession() {
    if (!isConfigured()) return null;
    const client = await getClient();
    const { data, error } = await client.auth.getSession();
    if (error) return null;
    return data?.session || null;
  }

  async function getCurrentProfile() {
    const session = await getSession();
    if (!session?.user) return null;
    const client = await getClient();
    const { data, error } = await client
      .from("profiles")
      .select("id, email, display_name, avatar_url, bio, role, created_at, updated_at")
      .eq("id", session.user.id)
      .maybeSingle();

    if (error) throw error;
    return data || null;
  }

  async function signInWithPassword(email, password) {
    const client = requireClient(await getClient());
    const { data, error } = await client.auth.signInWithPassword({
      email: String(email || "").trim(),
      password: String(password || ""),
    });
    if (error) throw error;
    return data;
  }

  async function signUp({ email, password, displayName }) {
    const client = requireClient(await getClient());
    const cleanName = String(displayName || "").trim().slice(0, 80);
    const { data, error } = await client.auth.signUp({
      email: String(email || "").trim(),
      password: String(password || ""),
      options: {
        data: cleanName ? { full_name: cleanName } : {},
      },
    });
    if (error) throw error;
    return data;
  }

  async function signInWithGoogle(redirectPath) {
    const client = requireClient(await getClient());
    const cfg = getConfig();
    const target = sanitizeNextPath(redirectPath || cfg.oauthRedirectPath, "/account.html");
    const redirectTo = `${window.location.origin}${target}`;
    const { data, error } = await client.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo },
    });
    if (error) throw error;
    return data;
  }

  async function signOut() {
    if (!isConfigured()) return;
    const client = await getClient();
    const { error } = await client.auth.signOut();
    if (error) throw error;
  }

  async function updateOwnProfile({ display_name, avatar_url, bio }) {
    const client = requireClient(await getClient());
    const session = await getSession();
    if (!session?.user) throw new Error("Bạn cần đăng nhập để cập nhật hồ sơ.");

    const safeAvatar = String(avatar_url || "").trim();
    if (safeAvatar && !/^https?:\/\//i.test(safeAvatar)) {
      throw new Error("URL ảnh đại diện phải bắt đầu bằng http:// hoặc https://");
    }

    const updates = {
      display_name: String(display_name || "").trim().slice(0, 80),
      avatar_url: safeAvatar || null,
      bio: String(bio || "").trim().slice(0, 300),
    };

    const { data, error } = await client
      .from("profiles")
      .update(updates)
      .eq("id", session.user.id)
      .select("id, email, display_name, avatar_url, bio, role, updated_at")
      .single();

    if (error) throw error;
    return data;
  }

  // ---------------------------- PUBLIC PRODUCTS ----------------------------

  async function fetchPublishedProducts() {
    if (!isConfigured()) return null;
    const client = await getClient();
    const PAGE_SIZE = 1000;
    const allRows = [];
    for (let from = 0; from < 5000; from += PAGE_SIZE) {
      const { data, error } = await client
        .from("products")
        .select(
          "id, name, brand, series, badge, image, highlights, variants, specs, colors, rating, sold, price_source, variant_type, variant_label, release_date, meta, is_published, is_legacy, sort_order",
        )
        .eq("is_published", true)
        .order("sort_order", { ascending: true })
        .range(from, from + PAGE_SIZE - 1);

      if (error) throw error;
      if (!Array.isArray(data) || data.length === 0) break;
      allRows.push(...data);
      if (data.length < PAGE_SIZE) break;
    }
    if (allRows.length === 0) return null;
    return allRows.map(mapDbRowToProduct).filter(Boolean);
  }

  // ---------------------------- PRODUCT REVIEWS ----------------------------

  async function fetchProductReviews(productId) {
    if (!isConfigured() || !productId) return [];
    const client = await getClient();
    const { data, error } = await client
      .from("product_reviews")
      .select("id, product_id, user_id, author_name, rating, comment, status, created_at, updated_at")
      .eq("product_id", String(productId))
      .order("created_at", { ascending: false });

    if (error) throw error;
    return Array.isArray(data) ? data : [];
  }

  async function submitProductReview({ productId, rating, comment, authorName }) {
    const client = requireClient(await getClient());
    const session = await getSession();
    if (!session?.user) throw new Error("Vui lòng đăng nhập để gửi đánh giá.");

    const profile = await getCurrentProfile();
    const cleanComment = String(comment || "").trim();
    if (cleanComment.length < 3) {
      throw new Error("Nội dung đánh giá tối thiểu 3 ký tự.");
    }
    const cleanAuthor =
      String(authorName || profile?.display_name || "").trim() ||
      session.user.email?.split("@")[0] ||
      "Thành viên Thanh Wind";

    const { data, error } = await client
      .from("product_reviews")
      .insert({
        product_id: String(productId),
        user_id: session.user.id,
        author_name: cleanAuthor.slice(0, 80),
        rating: Math.max(1, Math.min(5, Math.round(Number(rating) || 5))),
        comment: cleanComment.slice(0, 2000),
        status: "published",
      })
      .select("id, product_id, user_id, author_name, rating, comment, status, created_at")
      .single();

    if (error) throw error;
    return data;
  }

  async function updateProductReview(id, { rating, comment }) {
    const client = requireClient(await getClient());
    const { data, error } = await client
      .from("product_reviews")
      .update({
        rating: Math.max(1, Math.min(5, Math.round(Number(rating) || 5))),
        comment: String(comment || "").trim().slice(0, 2000),
      })
      .eq("id", id)
      .select("id, rating, comment, status, updated_at")
      .single();
    if (error) throw error;
    return data;
  }

  async function deleteProductReview(id) {
    const client = requireClient(await getClient());
    const { error } = await client.from("product_reviews").delete().eq("id", id);
    if (error) throw error;
  }

  // ---------------------------- SERVICE REVIEWS ----------------------------

  async function fetchServiceReviews({ category = "all" } = {}) {
    if (!isConfigured()) return [];
    const client = await getClient();
    let query = client
      .from("service_reviews")
      .select("id, user_id, author_name, category, rating, comment, status, created_at, updated_at")
      .order("created_at", { ascending: false });

    if (category && category !== "all") {
      query = query.eq("category", category);
    }

    const { data, error } = await query;
    if (error) throw error;
    return Array.isArray(data) ? data : [];
  }

  async function submitServiceReview({ category = "general", rating, comment, authorName }) {
    const client = requireClient(await getClient());
    const session = await getSession();
    if (!session?.user) throw new Error("Vui lòng đăng nhập để gửi góp ý / đánh giá.");

    const profile = await getCurrentProfile();
    const cleanComment = String(comment || "").trim();
    if (cleanComment.length < 3) {
      throw new Error("Nội dung góp ý tối thiểu 3 ký tự.");
    }
    const cleanAuthor =
      String(authorName || profile?.display_name || "").trim() ||
      session.user.email?.split("@")[0] ||
      "Thành viên Thanh Wind";

    const safeCategory = REVIEW_CATEGORIES[category] ? category : "general";

    const { data, error } = await client
      .from("service_reviews")
      .insert({
        user_id: session.user.id,
        author_name: cleanAuthor.slice(0, 80),
        category: safeCategory,
        rating: Math.max(1, Math.min(5, Math.round(Number(rating) || 5))),
        comment: cleanComment.slice(0, 2000),
        status: "published",
      })
      .select("id, user_id, author_name, category, rating, comment, status, created_at")
      .single();

    if (error) throw error;
    return data;
  }

  async function deleteServiceReview(id) {
    const client = requireClient(await getClient());
    const { error } = await client.from("service_reviews").delete().eq("id", id);
    if (error) throw error;
  }

  async function fetchMyReviews() {
    const client = requireClient(await getClient());
    const session = await getSession();
    if (!session?.user) return { productReviews: [], serviceReviews: [] };

    const [prodRes, svcRes] = await Promise.all([
      client
        .from("product_reviews")
        .select("id, product_id, rating, comment, status, created_at, products(name)")
        .eq("user_id", session.user.id)
        .order("created_at", { ascending: false }),
      client
        .from("service_reviews")
        .select("id, category, rating, comment, status, created_at")
        .eq("user_id", session.user.id)
        .order("created_at", { ascending: false }),
    ]);

    if (prodRes.error) throw prodRes.error;
    if (svcRes.error) throw svcRes.error;

    return {
      productReviews: prodRes.data || [],
      serviceReviews: svcRes.data || [],
    };
  }

  // ---------------------------- ADMIN HELPERS ----------------------------

  async function requireAdmin({ redirectTo = "/admin/login.html" } = {}) {
    if (!isConfigured()) {
      return { ok: false, reason: "unconfigured" };
    }
    const session = await getSession();
    if (!session?.user) {
      if (redirectTo) window.location.replace(redirectTo);
      return { ok: false, reason: "unauthenticated" };
    }
    const profile = await getCurrentProfile();
    if (!profile || profile.role !== "admin") {
      await signOut().catch(() => {});
      if (redirectTo) {
        window.location.replace(`${redirectTo}?error=forbidden`);
      }
      return { ok: false, reason: "forbidden" };
    }
    return { ok: true, session, profile };
  }

  async function adminFetchAllProducts() {
    const client = requireClient(await getClient());
    const { data, error } = await client
      .from("products")
      .select(
        "id, name, brand, series, badge, image, highlights, variants, specs, colors, rating, sold, price_source, variant_type, variant_label, release_date, meta, is_published, is_legacy, sort_order, updated_at",
      )
      .order("sort_order", { ascending: true })
      .order("updated_at", { ascending: false });
    if (error) throw error;
    return data || [];
  }

  async function adminUpsertProduct(payload) {
    const client = requireClient(await getClient());
    const row = mapProductFormToRow(payload);
    if (!row.id || !row.name || !row.brand) {
      throw new Error("Bắt buộc nhập ID (slug), Tên sản phẩm và Hãng.");
    }
    const { data, error } = await client
      .from("products")
      .upsert(row, { onConflict: "id" })
      .select("id, name, brand, is_published, is_legacy, updated_at")
      .single();
    if (error) throw error;
    return data;
  }

  async function adminToggleProductPublish(id, isPublished) {
    const client = requireClient(await getClient());
    const { data, error } = await client
      .from("products")
      .update({ is_published: Boolean(isPublished) })
      .eq("id", id)
      .select("id, is_published, updated_at")
      .single();
    if (error) throw error;
    return data;
  }

  async function adminDeleteProduct(id) {
    const client = requireClient(await getClient());
    const { error } = await client.from("products").delete().eq("id", id);
    if (error) throw error;
  }

  async function adminFetchAllProductReviews() {
    const client = requireClient(await getClient());
    const { data, error } = await client
      .from("product_reviews")
      .select("id, product_id, user_id, author_name, rating, comment, status, created_at, updated_at, products(name, brand)")
      .order("created_at", { ascending: false });
    if (error) throw error;
    return data || [];
  }

  async function adminSetProductReviewStatus(id, status) {
    const client = requireClient(await getClient());
    const safeStatus = status === "hidden" ? "hidden" : "published";
    const { data, error } = await client
      .from("product_reviews")
      .update({ status: safeStatus })
      .eq("id", id)
      .select("id, status, updated_at")
      .single();
    if (error) throw error;
    return data;
  }

  async function adminDeleteProductReview(id) {
    return deleteProductReview(id);
  }

  async function adminFetchAllServiceReviews() {
    const client = requireClient(await getClient());
    const { data, error } = await client
      .from("service_reviews")
      .select("id, user_id, author_name, category, rating, comment, status, created_at, updated_at")
      .order("created_at", { ascending: false });
    if (error) throw error;
    return data || [];
  }

  async function adminSetServiceReviewStatus(id, status) {
    const client = requireClient(await getClient());
    const safeStatus = status === "hidden" ? "hidden" : "published";
    const { data, error } = await client
      .from("service_reviews")
      .update({ status: safeStatus })
      .eq("id", id)
      .select("id, status, updated_at")
      .single();
    if (error) throw error;
    return data;
  }

  async function adminDeleteServiceReview(id) {
    return deleteServiceReview(id);
  }

  function onAuthStateChange(callback) {
    if (!isConfigured()) return () => {};
    let unsub = () => {};
    getClient()
      .then((client) => {
        if (!client) return;
        const { data } = client.auth.onAuthStateChange((event, session) => {
          callback(event, session);
        });
        unsub = () => data?.subscription?.unsubscribe?.();
      })
      .catch(() => {});
    return () => unsub();
  }

  window.ThanhWindSupabase = {
    REVIEW_CATEGORIES,
    isConfigured,
    getClient,
    getSession,
    getCurrentProfile,
    onAuthStateChange,
    signInWithPassword,
    signUp,
    signInWithGoogle,
    signOut,
    updateOwnProfile,
    fetchPublishedProducts,
    fetchProductReviews,
    submitProductReview,
    updateProductReview,
    deleteProductReview,
    fetchServiceReviews,
    submitServiceReview,
    deleteServiceReview,
    fetchMyReviews,
    requireAdmin,
    adminFetchAllProducts,
    adminUpsertProduct,
    adminToggleProductPublish,
    adminDeleteProduct,
    adminFetchAllProductReviews,
    adminSetProductReviewStatus,
    adminDeleteProductReview,
    adminFetchAllServiceReviews,
    adminSetServiceReviewStatus,
    adminDeleteServiceReview,
    utils: {
      escapeHtml,
      formatDateTime,
      renderStars,
      sanitizeNextPath,
    },
  };
})(window);
