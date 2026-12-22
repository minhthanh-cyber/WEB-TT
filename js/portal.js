window.WEBTT_DB_SCHEMA = {"profiles":{"pk":"id","role":"role","pwUpdatedAt":null},"products":{"cols":["id","name","brand","series","badge","image","highlights","variants","specs","colors","rating","sold","price_source","variant_type","variant_label","release_date","meta","is_published","is_legacy","sort_order","created_at","updated_at"],"pkCol":"id","nameCol":"name","brandCol":"brand","hiddenCol":null,"priceCol":null,"dataCol":"meta","dataIsJson":true},"product_reviews":{"cols":["id","product_id","user_id","author_name","rating","comment","status","created_at","updated_at"],"productCol":"product_id","ratingCol":"rating","textCol":"comment","userCol":"user_id","authorCol":"author_name","createdCol":"created_at"},"service_reviews":{"cols":["id","user_id","author_name","category","rating","comment","status","created_at","updated_at"],"ratingCol":"rating","textCol":"comment","userCol":"user_id","authorCol":"author_name","createdCol":"created_at"}};
(() => {
  'use strict';

  const SCHEMA = window.WEBTT_DB_SCHEMA || {};
  const DAY_MS = 24 * 60 * 60 * 1000;
  const MAX_AGE_DAYS = 30;
  const productCache = new Map();

  const $ = (s, r = document) => r.querySelector(s);

  function escHtml(v) {
    return String(v == null ? '' : v)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function authApi() {
    return window.ThanhWindAuth || null;
  }

  function getSession() {
    const a = authApi();
    if (a?.getSession) return a.getSession();
    try { return JSON.parse(localStorage.getItem('webtt_sb_session_v1') || 'null'); }
    catch { return null; }
  }

  function isReady() {
    return Boolean(window.WEBTT_SUPABASE_URL && window.WEBTT_SUPABASE_ANON_KEY);
  }

  async function sb(path, opts = {}) {
    const a = authApi();
    if (a?.sbFetch) return a.sbFetch(path, opts);
    throw new Error('auth-modal.js chưa được nạp.');
  }

  function showMsg(type, text) {
    const m = $('#tw-portal-msg');
    if (!m) return;
    m.className = `tw-portal-msg show ${type}`;
    m.textContent = text;
  }

  function buildPortal() {
    if ($('#tw-portal-backdrop')) return;
    const el = document.createElement('div');
    el.id = 'tw-portal-backdrop';
    el.className = 'tw-portal-backdrop';
    el.innerHTML = `
      <div class="tw-portal-sheet" role="dialog" aria-modal="true">
        <div class="tw-portal-top">
          <div>
            <h2 class="tw-portal-title">Cổng Client & Admin</h2>
            <span class="tw-portal-badge" id="tw-portal-role-badge">Chế độ: Khách</span>
          </div>
          <button type="button" class="tw-portal-btn secondary" id="tw-portal-close">Đóng</button>
        </div>

        <div class="tw-portal-msg" id="tw-portal-msg"></div>

        <div class="tw-portal-tabs">
          <button type="button" class="tw-portal-tab active" data-ptab="client">Client (Đánh giá & tài khoản)</button>
          <button type="button" class="tw-portal-tab" data-ptab="admin">Admin Portal</button>
        </div>

        <div id="tw-pane-client">
          <div id="tw-client-logged-out" class="tw-portal-row" style="margin-bottom:10px;">
            <span>Bạn chưa đăng nhập Supabase. Đăng nhập để gửi đánh giá và đồng bộ quyền.</span>
            <button type="button" class="tw-portal-btn" id="tw-portal-open-login">Đăng nhập / Đăng ký</button>
          </div>
          <div id="tw-client-session-bar" style="display:none;margin-bottom:10px;" class="tw-portal-row">
            <span id="tw-client-who"></span>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button type="button" class="tw-portal-btn secondary" id="tw-portal-account-btn">Tài khoản</button>
              <button type="button" class="tw-portal-btn secondary" id="tw-portal-logout">Đăng xuất</button>
            </div>
          </div>

          <h3 style="font-size:15px;font-weight:800;margin:14px 0 8px;">Gửi đánh giá lên Supabase</h3>
          <div class="tw-portal-grid">
            <select class="tw-portal-select" id="tw-rev-target">
              <option value="product_reviews">Đánh giá sản phẩm (product_reviews)</option>
              <option value="service_reviews">Đánh giá dịch vụ (service_reviews)</option>
            </select>
            <input class="tw-portal-input" id="tw-rev-slug" type="text" placeholder="Mã/ID máy (vd: iphone-17-pro-max)" />
            <select class="tw-portal-select" id="tw-rev-rating">
              <option value="5">5 sao</option>
              <option value="4">4 sao</option>
              <option value="3">3 sao</option>
              <option value="2">2 sao</option>
              <option value="1">1 sao</option>
            </select>
            <input class="tw-portal-input" id="tw-rev-comment" type="text" placeholder="Nhận xét của bạn..." />
          </div>
          <div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="tw-portal-btn" id="tw-rev-submit">Gửi đánh giá</button>
            <button type="button" class="tw-portal-btn secondary" id="tw-rev-reload">Tải đánh giá mới nhất</button>
          </div>
          <div class="tw-portal-list" id="tw-rev-list"></div>
        </div>

        <div id="tw-pane-admin" style="display:none;">
          <p id="tw-adm-gate-note" style="font-size:13px;color:#475569;margin:0 0 10px;">
            Chỉ tài khoản đã xác minh <code>profiles.role === 'admin'</code> trên Supabase mới có quyền sửa/ẩn/thêm sản phẩm.
          </p>
          <div id="tw-adm-controls">
            <div class="tw-portal-grid">
              <input class="tw-portal-input" id="tw-adm-id" type="text" placeholder="ID sản phẩm (vd: honor-magic8-pro)" />
              <input class="tw-portal-input" id="tw-adm-name" type="text" placeholder="Tên sản phẩm" />
              <input class="tw-portal-input" id="tw-adm-brand" type="text" placeholder="Hãng (iPhone, Samsung, Xiaomi...)" />
              <input class="tw-portal-input" id="tw-adm-price" type="text" placeholder="Giá tham khảo (vd: 24.990.000đ)" />
            </div>
            <div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap;">
              <button type="button" class="tw-portal-btn" id="tw-adm-save">Lưu sản phẩm lên Supabase</button>
              <button type="button" class="tw-portal-btn secondary" id="tw-adm-load-products">Tải danh sách sản phẩm</button>
              <input class="tw-portal-input" id="tw-adm-search" type="text" placeholder="Tìm nhanh ID/tên..." style="max-width:220px;" />
            </div>
          </div>
          <div class="tw-portal-list" id="tw-adm-products"></div>
          <h3 style="font-size:15px;font-weight:800;margin:16px 0 8px;">Đánh giá gần đây</h3>
          <div class="tw-portal-list" id="tw-adm-list"></div>
        </div>
      </div>
    `;
    document.body.appendChild(el);

    $('#tw-portal-close').addEventListener('click', closePortal);
    el.addEventListener('click', (e) => { if (e.target === el) closePortal(); });
    el.querySelectorAll('.tw-portal-tab').forEach((btn) => {
      btn.addEventListener('click', () => switchPane(btn.dataset.ptab));
    });

    $('#tw-portal-open-login').addEventListener('click', () => {
      closePortal();
      if (authApi()?.open) authApi().open('login');
    });
    $('#tw-portal-account-btn').addEventListener('click', () => {
      closePortal();
      if (authApi()?.open) authApi().open('login');
    });
    $('#tw-portal-logout').addEventListener('click', () => {
      if (authApi()?.saveSession) authApi().saveSession(null);
      refreshRoleUI();
      showMsg('ok', 'Đã đăng xuất khỏi Supabase.');
    });

    $('#tw-rev-target').addEventListener('change', () => {
      $('#tw-rev-slug').style.display = $('#tw-rev-target').value === 'product_reviews' ? 'block' : 'none';
      loadReviews();
    });
    $('#tw-rev-submit').addEventListener('click', submitReview);
    $('#tw-rev-reload').addEventListener('click', loadReviews);
    $('#tw-adm-save').addEventListener('click', adminUpsertProduct);
    $('#tw-adm-load-products').addEventListener('click', loadProductsAdmin);
    $('#tw-adm-search').addEventListener('input', loadProductsAdmin);
  }

  function refreshRoleUI() {
    const sess = getSession();
    const badge = $('#tw-portal-role-badge');
    const outBox = $('#tw-client-logged-out');
    const bar = $('#tw-client-session-bar');
    const who = $('#tw-client-who');
    if (!isReady()) {
      if (badge) badge.textContent = 'Chưa cấu hình Supabase';
      return;
    }
    if (badge) {
      badge.textContent = sess?.token
        ? `${sess.email} · role=${sess.role || 'client'}`
        : 'Chế độ: Khách';
    }
    if (outBox) outBox.style.display = sess?.token ? 'none' : 'flex';
    if (bar && who) {
      bar.style.display = sess?.token ? 'flex' : 'none';
      if (sess?.token) {
        const isG = String(sess.provider || '').toLowerCase() === 'google';
        const daysLeft = Math.max(0, MAX_AGE_DAYS - Math.floor((Date.now() - Number(sess.passwordUpdatedAt || Date.now())) / DAY_MS));
        who.textContent = isG
          ? `${sess.email} · ${sess.role || 'client'} (Google)`
          : `${sess.email} · ${sess.role || 'client'} (đổi MK sau ${daysLeft} ngày)`;
      }
    }
  }

  async function reverifyRoleFromDb() {
    const sess = getSession();
    if (!sess?.token || !sess?.userId || !authApi()?.fetchProfileInfo) return sess;
    const prof = await authApi().fetchProfileInfo(sess.userId, sess.token);
    if (prof.role && prof.role !== sess.role) {
      const next = { ...sess, role: prof.role };
      authApi().saveSession(next);
      return next;
    }
    return sess;
  }

  async function switchPane(tab) {
    document.querySelectorAll('.tw-portal-tab').forEach((b) => b.classList.toggle('active', b.dataset.ptab === tab));
    $('#tw-pane-client').style.display = tab === 'client' ? 'block' : 'none';
    $('#tw-pane-admin').style.display = tab === 'admin' ? 'block' : 'none';
    if (tab === 'admin') {
      const sess = await reverifyRoleFromDb();
      const isAdmin = Boolean(sess?.token && sess?.role === 'admin');
      $('#tw-adm-controls').style.opacity = isAdmin ? '1' : '0.55';
      $('#tw-adm-gate-note').textContent = isAdmin
        ? `Đã xác minh quyền Admin (${sess.email}). Đang kết nối bảng products (${(SCHEMA.products?.cols || []).join(', ')}).`
        : 'Chưa có quyền Admin: hãy đăng nhập tài khoản có profiles.role === "admin" để thực hiện thao tác ghi.';
      if (isAdmin) await loadProductsAdmin();
    }
    await loadReviews();
  }

  async function loadReviews() {
    const table = $('#tw-rev-target')?.value || 'product_reviews';
    const rMeta = SCHEMA[table] || {};
    const box = $('#tw-rev-list');
    const admBox = $('#tw-adm-list');
    if (!isReady()) return;
    try {
      const orderPart = rMeta.createdCol ? `&order=${encodeURIComponent(rMeta.createdCol)}.desc` : '';
      const { data } = await sb(`/rest/v1/${table}?select=*${orderPart}&limit=10`, {
        token: getSession()?.token || ''
      });
      const rows = Array.isArray(data) ? data : [];
      const html = rows.length
        ? rows.map((r) => {
            const target = rMeta.productCol && r[rMeta.productCol] ? String(r[rMeta.productCol]) : table;
            const rating = rMeta.ratingCol && r[rMeta.ratingCol] != null ? `${r[rMeta.ratingCol]}★` : '';
            const txt = rMeta.textCol && r[rMeta.textCol] != null ? String(r[rMeta.textCol]) : JSON.stringify(r).slice(0, 120);
            const author = rMeta.authorCol && r[rMeta.authorCol] ? String(r[rMeta.authorCol]) : (rMeta.userCol && r[rMeta.userCol] ? String(r[rMeta.userCol]).slice(0, 8) : '');
            return `<div class="tw-portal-row">
              <div><strong>${escHtml(target)}</strong> ${rating ? `· ${escHtml(rating)}` : ''} — ${escHtml(txt)}</div>
              <span style="color:#64748b;font-size:11.5px;">${escHtml(author)}</span>
            </div>`;
          }).join('')
        : '<div class="tw-portal-row">Chưa có đánh giá nào trong bảng này.</div>';
      if (box) box.innerHTML = html;
      if (admBox) admBox.innerHTML = html;
    } catch (err) {
      const msg = `<div class="tw-portal-row">Không tải được ${escHtml(table)}: ${escHtml(err.message)}</div>`;
      if (box) box.innerHTML = msg;
      if (admBox) admBox.innerHTML = msg;
    }
  }

  async function submitReview() {
    const sess = getSession();
    if (!sess?.token) return showMsg('err', 'Vui lòng đăng nhập tài khoản Client trước khi gửi đánh giá.');
    const table = $('#tw-rev-target').value;
    const rMeta = SCHEMA[table] || {};
    const slug = ($('#tw-rev-slug').value || '').trim();
    const rating = Number($('#tw-rev-rating').value || 5);
    const comment = $('#tw-rev-comment').value.trim();
    if (!comment) return showMsg('err', 'Vui lòng nhập nội dung nhận xét.');
    if (table === 'product_reviews' && rMeta.productCol && !slug) {
      return showMsg('err', 'Vui lòng nhập mã/ID máy muốn đánh giá (vd: iphone-17-pro-max).');
    }
    if (!rMeta.textCol) {
      return showMsg('err', `Chưa xác định được cột nội dung của bảng ${table}.`);
    }

    const payload = {};
    if (table === 'product_reviews' && rMeta.productCol) payload[rMeta.productCol] = slug;
    if (rMeta.ratingCol) payload[rMeta.ratingCol] = rating;
    payload[rMeta.textCol] = comment;
    if (rMeta.userCol && sess.userId) payload[rMeta.userCol] = sess.userId;
    if (rMeta.authorCol) payload[rMeta.authorCol] = (sess.email || 'client').split('@')[0];

    try {
      await sb(`/rest/v1/${table}`, {
        method: 'POST',
        token: sess.token,
        headers: { Prefer: 'return=representation' },
        body: payload
      });
      $('#tw-rev-comment').value = '';
      showMsg('ok', `Đã lưu đánh giá thật lên Supabase (${table}).`);
      await loadReviews();
    } catch (err) {
      showMsg('err', `Supabase từ chối lưu (${table}): ${err.message}`);
    }
  }

  function parseProductData(row) {
    const pMeta = SCHEMA.products || {};
    if (!pMeta.dataCol) return {};
    const raw = row[pMeta.dataCol];
    if (!raw) return {};
    if (typeof raw === 'object') return { ...raw };
    try { return JSON.parse(String(raw)); } catch { return {}; }
  }

  async function loadProductsAdmin() {
    const box = $('#tw-adm-products');
    if (!box) return;
    const sess = getSession();
    const pMeta = SCHEMA.products || {};
    const pkCol = pMeta.pkCol || 'id';
    const nameCol = pMeta.nameCol || 'name';
    const brandCol = pMeta.brandCol || 'brand';
    const hiddenCol = pMeta.hiddenCol || null;
    const q = ($('#tw-adm-search')?.value || '').trim().toLowerCase();

    try {
      const { data, headers } = await sb(`/rest/v1/products?select=*&limit=250`, {
        token: sess?.token || '',
        headers: { Prefer: 'count=exact' }
      });
      const rows = Array.isArray(data) ? data : [];
      productCache.clear();
      rows.forEach((r) => productCache.set(String(r[pkCol]), r));
      const filtered = q
        ? rows.filter((r) => `${r[pkCol] || ''} ${r[nameCol] || ''} ${r[brandCol] || ''}`.toLowerCase().includes(q))
        : rows;
      const rangeHdr = headers.get('content-range') || '';
      const headerHtml = `<div class="tw-portal-row" style="background:#eff6ff;"><strong>Tổng hiển thị: ${filtered.length}/${rows.length}</strong><span style="font-size:11.5px;color:#1d4ed8;">${escHtml(rangeHdr)}</span></div>`;
      const itemsHtml = filtered.slice(0, 20).map((r) => {
        const id = String(r[pkCol] || '');
        const isHidden = hiddenCol ? Boolean(r[hiddenCol]) : false;
        return `<div class="tw-portal-row">
          <div><strong>${escHtml(r[nameCol] || id)}</strong> · <span style="color:#64748b;">${escHtml(r[brandCol] || '')}</span> ${isHidden ? '<span style="color:#b45309;">[Đang ẩn]</span>' : ''}</div>
          <div style="display:flex;gap:6px;">
            <button type="button" class="tw-portal-btn secondary" data-edit-id="${escHtml(id)}" style="padding:6px 10px;font-size:12px;">Sửa</button>
            ${hiddenCol ? `<button type="button" class="tw-portal-btn secondary" data-toggle-id="${escHtml(id)}" style="padding:6px 10px;font-size:12px;">${isHidden ? 'Hiện' : 'Ẩn'}</button>` : ''}
          </div>
        </div>`;
      }).join('');
      box.innerHTML = headerHtml + (itemsHtml || '<div class="tw-portal-row">Không khớp sản phẩm nào.</div>');

      box.querySelectorAll('[data-edit-id]').forEach((b) => {
        b.addEventListener('click', () => {
          const row = productCache.get(b.dataset.editId);
          if (!row) return;
          const d = parseProductData(row);
          $('#tw-adm-id').value = row[pkCol] || '';
          $('#tw-adm-name').value = row[nameCol] || d.name || '';
          $('#tw-adm-brand').value = row[brandCol] || d.brand || '';
          $('#tw-adm-price').value = (pMeta.priceCol ? row[pMeta.priceCol] : '') || d.price || d.price_text || '';
          showMsg('ok', `Đang chọn sửa "${row[pkCol]}" (giữ nguyên toàn bộ specs gốc trong ${pMeta.dataCol || 'bản ghi'}).`);
        });
      });

      box.querySelectorAll('[data-toggle-id]').forEach((b) => {
        b.addEventListener('click', async () => {
          const row = productCache.get(b.dataset.toggleId);
          if (!row || !hiddenCol) return;
          const curSess = getSession();
          if (!curSess?.token || curSess.role !== 'admin') {
            return showMsg('err', 'Chỉ Admin mới đổi được trạng thái ẩn/hiện.');
          }
          const nextHidden = !Boolean(row[hiddenCol]);
          try {
            await sb(`/rest/v1/products?${encodeURIComponent(pkCol)}=eq.${encodeURIComponent(row[pkCol])}`, {
              method: 'PATCH',
              token: curSess.token,
              body: { [hiddenCol]: nextHidden }
            });
            showMsg('ok', `Đã cập nhật "${row[pkCol]}" -> ${nextHidden ? 'Ẩn' : 'Hiện'}.`);
            await loadProductsAdmin();
          } catch (err) {
            showMsg('err', `Lỗi cập nhật ẩn/hiện: ${err.message}`);
          }
        });
      });
    } catch (err) {
      box.innerHTML = `<div class="tw-portal-row">Lỗi tải products: ${escHtml(err.message)}</div>`;
    }
  }

  async function adminUpsertProduct() {
    const sess = await reverifyRoleFromDb();
    if (!sess?.token || sess.role !== 'admin') {
      return showMsg('err', 'Từ chối truy cập: tài khoản hiện tại không có profiles.role === "admin".');
    }
    const pMeta = SCHEMA.products || {};
    const pkCol = pMeta.pkCol || 'id';
    const id = $('#tw-adm-id').value.trim();
    const name = $('#tw-adm-name').value.trim();
    const brand = $('#tw-adm-brand').value.trim();
    const price = $('#tw-adm-price').value.trim();
    if (!id || !name) return showMsg('err', 'Cần nhập ID/slug và tên sản phẩm.');

    const existing = productCache.get(id);
    const mergedData = existing ? parseProductData(existing) : {};
    mergedData.id = id;
    mergedData.name = name;
    if (brand) mergedData.brand = brand;
    if (price) mergedData.price = price;

    const payload = {};
    if (pMeta.cols?.includes(pkCol)) payload[pkCol] = id;
    if (pMeta.nameCol && pMeta.cols?.includes(pMeta.nameCol)) payload[pMeta.nameCol] = name;
    if (pMeta.brandCol && pMeta.cols?.includes(pMeta.brandCol)) payload[pMeta.brandCol] = brand || mergedData.brand || '';
    if (pMeta.hiddenCol && pMeta.cols?.includes(pMeta.hiddenCol)) payload[pMeta.hiddenCol] = existing ? Boolean(existing[pMeta.hiddenCol]) : false;
    if (pMeta.priceCol && pMeta.cols?.includes(pMeta.priceCol) && price) payload[pMeta.priceCol] = price;
    if (pMeta.dataCol && pMeta.cols?.includes(pMeta.dataCol)) {
      payload[pMeta.dataCol] = pMeta.dataIsJson ? mergedData : JSON.stringify(mergedData);
    }

    try {
      await sb(`/rest/v1/products?on_conflict=${encodeURIComponent(pkCol)}`, {
        method: 'POST',
        token: sess.token,
        headers: { Prefer: 'resolution=merge-duplicates,return=representation' },
        body: [payload]
      });
      showMsg('ok', `Đã lưu sản phẩm "${id}" lên Supabase (đúng cột: ${Object.keys(payload).join(', ')}).`);
      await loadProductsAdmin();
    } catch (err) {
      showMsg('err', `Lỗi ghi products: ${err.message}`);
    }
  }

  function openPortal(tab = 'client') {
    buildPortal();
    refreshRoleUI();
    switchPane(tab);
    $('#tw-portal-backdrop').classList.add('open');
  }

  function closePortal() {
    const b = $('#tw-portal-backdrop');
    if (b) b.classList.remove('open');
  }

  function mountHiddenAdminButton() {
    if ($('.tw-admin-secret-btn')) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'tw-admin-secret-btn';
    btn.textContent = 'Portal';
    btn.title = 'Mở Client & Admin Portal';
    btn.addEventListener('click', () => openPortal('client'));
    document.body.appendChild(btn);
  }

  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.altKey && (e.key === 'a' || e.key === 'A')) {
      e.preventDefault();
      openPortal('admin');
    }
  });
  window.addEventListener('webtt:auth-changed', refreshRoleUI);
  window.WebTTPortal = { open: openPortal, close: closePortal };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => { buildPortal(); mountHiddenAdminButton(); refreshRoleUI(); });
  } else {
    buildPortal();
    mountHiddenAdminButton();
    refreshRoleUI();
  }
})();