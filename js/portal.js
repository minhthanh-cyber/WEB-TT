(() => {
  'use strict';

  const SUPABASE_URL = window.WEBTT_SUPABASE_URL || 'https://iwzobythpyrpamrvvgle.supabase.co';
  const SUPABASE_ANON_KEY = window.WEBTT_SUPABASE_ANON_KEY || '';
  const LOCAL_REVIEWS_KEY = 'webtt_local_reviews_v1';
  const LOCAL_PRODUCTS_KEY = 'webtt_local_admin_products_v1';

  const $ = (s, r = document) => r.querySelector(s);

  function loadJson(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback)); }
    catch { return fallback; }
  }
  function saveJson(key, val) {
    localStorage.setItem(key, JSON.stringify(val));
  }

  function hasSupabase() {
    return Boolean(SUPABASE_URL && SUPABASE_ANON_KEY && SUPABASE_ANON_KEY.length > 20);
  }

  async function sbRequest(path, { method = 'GET', token = '', body = null } = {}) {
    const headers = {
      apikey: SUPABASE_ANON_KEY,
      Authorization: `Bearer ${token || SUPABASE_ANON_KEY}`,
      'Content-Type': 'application/json'
    };
    const res = await fetch(`${SUPABASE_URL}${path}`, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined
    });
    const text = await res.text();
    let data = null;
    try { data = text ? JSON.parse(text) : null; } catch { data = text; }
    if (!res.ok) {
      throw new Error((data && (data.msg || data.message || data.error_description)) || `HTTP ${res.status}`);
    }
    return data;
  }

  function getAuthSession() {
    return loadJson('webtt_sb_session_v1', null);
  }
  function setAuthSession(s) {
    if (!s) localStorage.removeItem('webtt_sb_session_v1');
    else localStorage.setItem('webtt_sb_session_v1', JSON.stringify(s));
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
            <h2 class="tw-portal-title" id="tw-portal-title">Cổng tài khoản & quản trị</h2>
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
          <div class="tw-portal-grid" id="tw-client-auth-box">
            <input class="tw-portal-input" id="tw-sb-email" type="email" placeholder="Email (Client)" />
            <input class="tw-portal-input" id="tw-sb-pass" type="password" placeholder="Mật khẩu" />
            <button type="button" class="tw-portal-btn" id="tw-sb-login">Đăng nhập Client</button>
            <button type="button" class="tw-portal-btn secondary" id="tw-sb-signup">Đăng ký Client (role=client)</button>
          </div>
          <div id="tw-client-session-bar" style="display:none;margin-bottom:10px;" class="tw-portal-row">
            <span id="tw-client-who"></span>
            <button type="button" class="tw-portal-btn secondary" id="tw-sb-logout">Đăng xuất</button>
          </div>

          <h3 style="font-size:15px;font-weight:800;margin:14px 0 8px;">Gửi đánh giá sản phẩm / dịch vụ</h3>
          <div class="tw-portal-grid">
            <select class="tw-portal-select" id="tw-rev-target">
              <option value="product_reviews">Đánh giá sản phẩm (product_reviews)</option>
              <option value="service_reviews">Đánh giá dịch vụ (service_reviews)</option>
            </select>
            <input class="tw-portal-input" id="tw-rev-slug" type="text" placeholder="Slug máy (vd: iphone-17-pro-max)" />
            <select class="tw-portal-select" id="tw-rev-rating">
              <option value="5">5 sao</option>
              <option value="4">4 sao</option>
              <option value="3">3 sao</option>
              <option value="2">2 sao</option>
              <option value="1">1 sao</option>
            </select>
            <input class="tw-portal-input" id="tw-rev-comment" type="text" placeholder="Nhận xét của bạn..." />
          </div>
          <div style="margin-top:10px;">
            <button type="button" class="tw-portal-btn" id="tw-rev-submit">Gửi đánh giá</button>
          </div>
          <div class="tw-portal-list" id="tw-rev-list"></div>
        </div>

        <div id="tw-pane-admin" style="display:none;">
          <p style="font-size:13px;color:#475569;margin:0 0 10px;">
            Cổng Admin yêu cầu tài khoản đã đăng nhập có <code>profiles.role === 'admin'</code>. Không sử dụng <code>service_role</code> trên trình duyệt.
          </p>
          <div class="tw-portal-grid">
            <input class="tw-portal-input" id="tw-adm-slug" type="text" placeholder="Slug sản phẩm (vd: honor-magic8-pro)" />
            <input class="tw-portal-input" id="tw-adm-name" type="text" placeholder="Tên sản phẩm" />
            <input class="tw-portal-input" id="tw-adm-brand" type="text" placeholder="Hãng (Apple, Samsung, Xiaomi...)" />
            <input class="tw-portal-input" id="tw-adm-price" type="text" placeholder="Giá tham khảo (vd: 24.990.000đ)" />
          </div>
          <div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="tw-portal-btn" id="tw-adm-save">Lưu sản phẩm lên Supabase</button>
            <button type="button" class="tw-portal-btn secondary" id="tw-adm-refresh">Tải danh sách đánh giá</button>
          </div>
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

    $('#tw-sb-login').addEventListener('click', () => authSupabase('login'));
    $('#tw-sb-signup').addEventListener('click', () => authSupabase('signup'));
    $('#tw-sb-logout').addEventListener('click', () => {
      setAuthSession(null);
      refreshRoleUI();
      showMsg('ok', 'Đã đăng xuất phiên Supabase.');
    });
    $('#tw-rev-submit').addEventListener('click', submitReview);
    $('#tw-adm-save').addEventListener('click', adminUpsertProduct);
    $('#tw-adm-refresh').addEventListener('click', renderReviewsList);
  }

  function showMsg(type, text) {
    const m = $('#tw-portal-msg');
    if (!m) return;
    m.className = `tw-portal-msg show ${type}`;
    m.textContent = text;
  }

  function switchPane(tab) {
    document.querySelectorAll('.tw-portal-tab').forEach((b) => b.classList.toggle('active', b.dataset.ptab === tab));
    $('#tw-pane-client').style.display = tab === 'client' ? 'block' : 'none';
    $('#tw-pane-admin').style.display = tab === 'admin' ? 'block' : 'none';
    renderReviewsList();
  }

  async function fetchProfileRole(userId, token) {
    if (!hasSupabase() || !userId || !token) return 'client';
    try {
      const rows = await sbRequest(`/rest/v1/profiles?id=eq.${encodeURIComponent(userId)}&select=role&limit=1`, { token });
      return rows?.[0]?.role || 'client';
    } catch {
      return 'client';
    }
  }

  async function authSupabase(mode) {
    const email = $('#tw-sb-email').value.trim();
    const password = $('#tw-sb-pass').value;
    if (!email || !password) return showMsg('err', 'Vui lòng nhập email và mật khẩu.');
    if (!hasSupabase()) {
      return showMsg('err', 'Chưa cấu hình WEBTT_SUPABASE_ANON_KEY. Đang dùng chế độ lưu cục bộ cho đánh giá.');
    }
    try {
      const endpoint = mode === 'signup' ? '/auth/v1/signup' : '/auth/v1/token?grant_type=password';
      const data = await sbRequest(endpoint, { method: 'POST', body: { email, password } });
      const token = data.access_token || data.session?.access_token;
      const user = data.user || data.session?.user;
      if (!token || !user) {
        return showMsg('ok', 'Đã gửi yêu cầu đăng ký. Hãy kiểm tra hộp thư xác nhận email.');
      }
      const role = await fetchProfileRole(user.id, token);
      setAuthSession({ token, userId: user.id, email: user.email || email, role });
      refreshRoleUI();
      showMsg('ok', `Đăng nhập thành công (${email}) · role=${role}`);
    } catch (err) {
      showMsg('err', `Lỗi Supabase Auth: ${err.message}`);
    }
  }

  async function submitReview() {
    const table = $('#tw-rev-target').value;
    const slug = ($('#tw-rev-slug').value || 'general').trim();
    const rating = Number($('#tw-rev-rating').value || 5);
    const comment = $('#tw-rev-comment').value.trim();
    if (!comment) return showMsg('err', 'Vui lòng nhập nội dung nhận xét.');

    const sess = getAuthSession();
    if (hasSupabase() && sess?.token) {
      try {
        const payload = table === 'product_reviews'
          ? { product_slug: slug, rating, comment, user_id: sess.userId }
          : { rating, comment, user_id: sess.userId };
        await sbRequest(`/rest/v1/${table}`, { method: 'POST', token: sess.token, body: payload });
        $('#tw-rev-comment').value = '';
        showMsg('ok', 'Đã gửi đánh giá lên Supabase.');
        renderReviewsList();
        return;
      } catch (err) {
        showMsg('err', `Gửi Supabase thất bại (${err.message}), lưu tạm cục bộ.`);
      }
    }
    const list = loadJson(LOCAL_REVIEWS_KEY, []);
    list.unshift({ id: Date.now(), table, slug, rating, comment, by: sess?.email || 'guest', createdAt: new Date().toISOString() });
    saveJson(LOCAL_REVIEWS_KEY, list);
    $('#tw-rev-comment').value = '';
    showMsg('ok', 'Đã lưu đánh giá cục bộ.');
    renderReviewsList();
  }

  async function adminUpsertProduct() {
    const sess = getAuthSession();
    if (!sess || sess.role !== 'admin') {
      return showMsg('err', 'Từ chối truy cập: tài khoản hiện tại không có profiles.role === "admin".');
    }
    const slug = $('#tw-adm-slug').value.trim();
    const name = $('#tw-adm-name').value.trim();
    const brand = $('#tw-adm-brand').value.trim();
    const price = $('#tw-adm-price').value.trim();
    if (!slug || !name) return showMsg('err', 'Cần nhập slug và tên sản phẩm.');

    if (hasSupabase()) {
      try {
        await sbRequest('/rest/v1/products?on_conflict=slug', {
          method: 'POST',
          token: sess.token,
          body: [{ slug, name, brand, price_text: price, is_published: true }]
        });
        showMsg('ok', `Đã đồng bộ sản phẩm "${slug}" lên Supabase.`);
        return;
      } catch (err) {
        return showMsg('err', `Lỗi ghi products: ${err.message}`);
      }
    }
    const list = loadJson(LOCAL_PRODUCTS_KEY, []);
    list.unshift({ slug, name, brand, price });
    saveJson(LOCAL_PRODUCTS_KEY, list);
    showMsg('ok', `Đã lưu tạm sản phẩm "${slug}".`);
  }

  async function renderReviewsList() {
    const box = $('#tw-rev-list');
    const admBox = $('#tw-adm-list');
    const localList = loadJson(LOCAL_REVIEWS_KEY, []);
    const html = localList.slice(0, 8).map((r) => `
      <div class="tw-portal-row">
        <div><strong>${r.slug}</strong> · ${r.rating}★ — ${r.comment}</div>
        <span style="color:#64748b;font-size:11.5px;">${r.by}</span>
      </div>
    `).join('') || '<div class="tw-portal-row">Chưa có đánh giá nào.</div>';
    if (box) box.innerHTML = html;
    if (admBox) admBox.innerHTML = html;
  }

  function refreshRoleUI() {
    const sess = getAuthSession();
    const badge = $('#tw-portal-role-badge');
    const bar = $('#tw-client-session-bar');
    const who = $('#tw-client-who');
    if (badge) badge.textContent = sess ? `Tài khoản: ${sess.email} (${sess.role})` : 'Chế độ: Khách';
    if (bar && who) {
      bar.style.display = sess ? 'flex' : 'none';
      who.textContent = sess ? `${sess.email} · role=${sess.role}` : '';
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

  // Phím tắt ẩn mở thẳng Admin Portal: Ctrl + Alt + A
  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.altKey && (e.key === 'a' || e.key === 'A')) {
      e.preventDefault();
      openPortal('admin');
    }
  });

  window.WebTTPortal = { open: openPortal, close: closePortal };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => { buildPortal(); mountHiddenAdminButton(); refreshRoleUI(); });
  } else {
    buildPortal();
    mountHiddenAdminButton();
    refreshRoleUI();
  }
})();