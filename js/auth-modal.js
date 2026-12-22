window.WEBTT_DB_SCHEMA = {"profiles":{"pk":"id","role":"role","pwUpdatedAt":null},"products":{"cols":["id","name","brand","series","badge","image","highlights","variants","specs","colors","rating","sold","price_source","variant_type","variant_label","release_date","meta","is_published","is_legacy","sort_order","created_at","updated_at"],"pkCol":"id","nameCol":"name","brandCol":"brand","hiddenCol":null,"priceCol":null,"dataCol":"meta","dataIsJson":true},"product_reviews":{"cols":["id","product_id","user_id","author_name","rating","comment","status","created_at","updated_at"],"productCol":"product_id","ratingCol":"rating","textCol":"comment","userCol":"user_id","authorCol":"author_name","createdCol":"created_at"},"service_reviews":{"cols":["id","user_id","author_name","category","rating","comment","status","created_at","updated_at"],"ratingCol":"rating","textCol":"comment","userCol":"user_id","authorCol":"author_name","createdCol":"created_at"}};
(() => {
  'use strict';

  const SESSION_KEY = 'webtt_sb_session_v1';
  const PW_TS_PREFIX = 'webtt_pw_ts_';
  const MAX_AGE_DAYS = 30;
  const DAY_MS = 24 * 60 * 60 * 1000;
  const SCHEMA = window.WEBTT_DB_SCHEMA || { profiles: { pk: 'id', role: 'role', pwUpdatedAt: null } };

  let currentTab = 'login';
  let forcedChange = false;

  const $ = (sel, root = document) => root.querySelector(sel);

  function escHtml(v) {
    return String(v == null ? '' : v)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getCfg() {
    const url = (window.WEBTT_SUPABASE_URL || '').replace(/\/+$/, '');
    const key = window.WEBTT_SUPABASE_ANON_KEY || '';
    return { url, key, ready: Boolean(url && key && key.length > 15) };
  }

  function isJwt(token) {
    return /^eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/.test(String(token || ''));
  }

  function loadSession() {
    try { return JSON.parse(localStorage.getItem(SESSION_KEY) || 'null'); }
    catch { return null; }
  }

  let authDirtyWithoutClient = false;

  function saveSession(s, rawData) {
    if (!s) {
      if (window.WebTTAuthSync?.clearAll) window.WebTTAuthSync.clearAll();
      else localStorage.removeItem(SESSION_KEY);
    } else {
      localStorage.setItem(SESSION_KEY, JSON.stringify(s));
      if (window.WebTTAuthSync?.writeFromModal) window.WebTTAuthSync.writeFromModal(s, rawData);
    }
    window.dispatchEvent(new CustomEvent('webtt:auth-changed', { detail: s }));
  }

  function buildHeaders(token, extra = {}) {
    const { key } = getCfg();
    const h = { apikey: key, 'Content-Type': 'application/json', ...extra };
    if (token) h.Authorization = `Bearer ${token}`;
    else if (isJwt(key)) h.Authorization = `Bearer ${key}`;
    return h;
  }

  async function sbFetch(path, { method = 'GET', token = '', body = null, headers = {}, _retried = false } = {}) {
    const cfg = getCfg();
    if (!cfg.ready) throw new Error('Chưa cấu hình URL / anon key Supabase trong js/supabase-config.js.');
    const res = await fetch(`${cfg.url}${path}`, {
      method,
      headers: buildHeaders(token, headers),
      body: body != null ? JSON.stringify(body) : undefined
    });
    if (res.status === 401 && token && !_retried) {
      const refreshed = await tryRefreshSession();
      if (refreshed?.token) {
        return sbFetch(path, { method, token: refreshed.token, body, headers, _retried: true });
      }
    }
    const text = await res.text();
    let data = null;
    try { data = text ? JSON.parse(text) : null; } catch { data = text; }
    if (!res.ok) {
      const msg = (data && (data.msg || data.message || data.error_description || data.error)) || `HTTP ${res.status}`;
      throw new Error(msg);
    }
    return { data, headers: res.headers };
  }

  async function tryRefreshSession() {
    const sess = loadSession();
    if (!sess?.refreshToken) return null;
    const cfg = getCfg();
    if (!cfg.ready) return null;
    try {
      const res = await fetch(`${cfg.url}/auth/v1/token?grant_type=refresh_token`, {
        method: 'POST',
        headers: buildHeaders('', {}),
        body: JSON.stringify({ refresh_token: sess.refreshToken })
      });
      if (!res.ok) return null;
      const d = await res.json();
      if (!d?.access_token) return null;
      const next = {
        ...sess,
        token: d.access_token,
        refreshToken: d.refresh_token || sess.refreshToken
      };
      saveSession(next, typeof d !== "undefined" ? d : { access_token: next.token, refresh_token: next.refreshToken });
      return next;
    } catch {
      return null;
    }
  }

  async function fetchProfileInfo(userId, token) {
    const p = SCHEMA.profiles || { pk: 'id', role: 'role', pwUpdatedAt: null };
    const cols = [p.role || 'role'];
    if (p.pwUpdatedAt) cols.push(p.pwUpdatedAt);
    try {
      const { data } = await sbFetch(
        `/rest/v1/profiles?${encodeURIComponent(p.pk || 'id')}=eq.${encodeURIComponent(userId)}&select=${encodeURIComponent(cols.join(','))}&limit=1`,
        { token }
      );
      const row = Array.isArray(data) ? data[0] : null;
      return {
        role: row?.[p.role || 'role'] || 'client',
        pwUpdatedAt: p.pwUpdatedAt ? (row?.[p.pwUpdatedAt] || null) : null
      };
    } catch {
      return { role: 'client', pwUpdatedAt: null };
    }
  }

  async function persistPasswordTimestamp(userId, token, isoTs) {
    try { localStorage.setItem(PW_TS_PREFIX + userId, isoTs); } catch {}
    const p = SCHEMA.profiles || {};
    if (p.pwUpdatedAt) {
      try {
        await sbFetch(
          `/rest/v1/profiles?${encodeURIComponent(p.pk || 'id')}=eq.${encodeURIComponent(userId)}`,
          { method: 'PATCH', token, body: { [p.pwUpdatedAt]: isoTs } }
        );
      } catch {}
    }
  }

  function resolvePasswordTs(user, profilePwTs) {
    const raw = profilePwTs || user?.user_metadata?.password_updated_at || localStorage.getItem(PW_TS_PREFIX + user?.id) || '';
    const ms = Date.parse(raw);
    return Number.isFinite(ms) ? ms : null;
  }

  function checkPasswordRules(pw) {
    const len = pw.length >= 12;
    const letter = /[a-zA-Z]/.test(pw);
    const digit = /[0-9]/.test(pw);
    const special = /[^a-zA-Z0-9\s]/.test(pw);
    const score = [len, letter, digit, special].filter(Boolean).length;
    return { len, letter, digit, special, score, valid: len && letter && digit && special };
  }

  function daysSince(ts) {
    if (!ts) return 0;
    return Math.max(0, Math.floor((Date.now() - Number(ts)) / DAY_MS));
  }

  function formatDate(ts) {
    if (!ts) return 'Chưa rõ';
    try { return new Date(ts).toLocaleDateString('vi-VN'); }
    catch { return ''; }
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function isGoogleUser(sess) {
    return String(sess?.provider || '').toLowerCase() === 'google';
  }

  function buildModal() {
    if ($('#tw-auth-backdrop')) return;
    const wrap = document.createElement('div');
    wrap.id = 'tw-auth-backdrop';
    wrap.className = 'tw-auth-backdrop';
    wrap.setAttribute('role', 'dialog');
    wrap.setAttribute('aria-modal', 'true');
    wrap.innerHTML = `
      <div class="tw-auth-dialog" id="tw-auth-dialog">
        <div class="tw-auth-head">
          <div class="tw-auth-brand">
            <span>THANH WIND</span>
            <span>•</span>
            <span>TÀI KHOẢN</span>
          </div>
          <button type="button" class="tw-auth-close" id="tw-auth-close" aria-label="Đóng">×</button>
        </div>

        <div id="tw-auth-body-forms">
          <h2 class="tw-auth-title" id="tw-auth-title">Đăng nhập tài khoản</h2>
          <p class="tw-auth-sub" id="tw-auth-sub">Đăng nhập hoặc tạo tài khoản khách hàng. Tài khoản mật khẩu bắt buộc đổi định kỳ sau <strong>30 ngày</strong>.</p>

          <div class="tw-auth-tabs" role="tablist">
            <button type="button" class="tw-auth-tab active" data-tab="login">Đăng nhập</button>
            <button type="button" class="tw-auth-tab" data-tab="register">Tạo tài khoản</button>
          </div>

          <div class="tw-auth-alert" id="tw-auth-alert"></div>

          <form id="tw-auth-form" autocomplete="on" novalidate>
            <div class="tw-auth-field">
              <label class="tw-auth-label" for="tw-username">Email tài khoản</label>
              <input class="tw-auth-input" id="tw-username" name="email" type="email" placeholder="ten@gmail.com" autocomplete="email" />
            </div>

            <div class="tw-auth-field">
              <label class="tw-auth-label" for="tw-password">Mật khẩu</label>
              <div class="tw-auth-input-row">
                <input class="tw-auth-input" id="tw-password" name="password" type="password" placeholder="Mật khẩu tài khoản (≥ 12 ký tự khi tạo mới)" autocomplete="current-password" />
                <button type="button" class="tw-auth-eye" id="tw-toggle-pw" aria-label="Hiện hoặc ẩn mật khẩu">👁</button>
              </div>
            </div>

            <div id="tw-register-extras" style="display:none;">
              <div class="tw-strength-bars" aria-label="Độ mạnh mật khẩu">
                <div class="tw-strength-bar" data-bar="1"></div>
                <div class="tw-strength-bar" data-bar="2"></div>
                <div class="tw-strength-bar" data-bar="3"></div>
                <div class="tw-strength-bar" data-bar="4"></div>
              </div>
              <div class="tw-rules-box">
                <div class="tw-rule" data-rule="len">○ 12+ ký tự</div>
                <div class="tw-rule" data-rule="letter">○ Chữ cái</div>
                <div class="tw-rule" data-rule="digit">○ Chữ số</div>
                <div class="tw-rule" data-rule="special">○ Ký tự đặc biệt</div>
              </div>
            </div>

            <p class="tw-auth-note">Dùng mật khẩu riêng từ 12 ký tự, bắt buộc đổi lại mỗi <strong>30 ngày</strong>. Xem <a href="./privacy-policy.html">Chính sách bảo mật</a>.</p>

            <button type="submit" class="tw-auth-submit" id="tw-auth-submit">Đăng nhập ↗</button>
          </form>

          <div class="tw-auth-social">
            <span class="tw-auth-social-label">Hoặc tiếp tục với Google / Gmail</span>
            <button type="button" class="tw-auth-google-icon" id="tw-auth-google" title="Đăng nhập bằng Google / Gmail" aria-label="Đăng nhập bằng Google hoặc Gmail">
              <svg width="22" height="22" viewBox="0 0 48 48" aria-hidden="true">
                <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.6 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.1 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/>
                <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.1 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/>
                <path fill="#4CAF50" d="M24 44c5.2 0 10-2 13.6-5.2l-6.3-5.2C29.4 35.1 26.8 36 24 36c-5.3 0-9.7-3.4-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/>
                <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.1-4.1 5.6l6.3 5.2C37.1 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/>
              </svg>
            </button>
          </div>
        </div>

        <div id="tw-auth-change-pw" style="display:none;">
          <h2 class="tw-auth-title" id="tw-cpw-title">Đổi mật khẩu định kỳ</h2>
          <p class="tw-auth-sub" id="tw-cpw-sub">Tài khoản của bạn đã quá 30 ngày chưa đổi mật khẩu. Vui lòng cập nhật mật khẩu mới.</p>
          <div class="tw-auth-alert" id="tw-cpw-alert"></div>
          <form id="tw-cpw-form" novalidate>
            <div class="tw-auth-field" id="tw-cpw-old-wrap">
              <label class="tw-auth-label" for="tw-cpw-old">Mật khẩu hiện tại</label>
              <input class="tw-auth-input" id="tw-cpw-old" type="password" placeholder="Nhập mật khẩu cũ" autocomplete="current-password" />
            </div>
            <div class="tw-auth-field">
              <label class="tw-auth-label" for="tw-cpw-new">Mật khẩu mới (≥ 12 ký tự)</label>
              <div class="tw-auth-input-row">
                <input class="tw-auth-input" id="tw-cpw-new" type="password" placeholder="Nhập mật khẩu mới" autocomplete="new-password" />
                <button type="button" class="tw-auth-eye" id="tw-toggle-cpw" aria-label="Hiện hoặc ẩn mật khẩu">👁</button>
              </div>
            </div>
            <div class="tw-strength-bars">
              <div class="tw-strength-bar" data-cbar="1"></div>
              <div class="tw-strength-bar" data-cbar="2"></div>
              <div class="tw-strength-bar" data-cbar="3"></div>
              <div class="tw-strength-bar" data-cbar="4"></div>
            </div>
            <div class="tw-rules-box">
              <div class="tw-rule" data-crule="len">○ 12+ ký tự</div>
              <div class="tw-rule" data-crule="letter">○ Chữ cái</div>
              <div class="tw-rule" data-crule="digit">○ Chữ số</div>
              <div class="tw-rule" data-crule="special">○ Ký tự đặc biệt</div>
            </div>
            <button type="submit" class="tw-auth-submit" id="tw-cpw-submit">Cập nhật mật khẩu ↗</button>
            <button type="button" class="tw-auth-secondary" id="tw-cpw-cancel">Hủy / Đăng xuất</button>
          </form>
        </div>

        <div id="tw-auth-profile" style="display:none;">
          <h2 class="tw-auth-title">Tài khoản của bạn</h2>
          <p class="tw-auth-sub">Thông tin tài khoản khách hàng của bạn.</p>
          <div class="tw-auth-profile-card" id="tw-profile-info"></div>
          <button type="button" class="tw-auth-secondary" id="tw-open-cpw">Đổi mật khẩu ngay</button>
          <button type="button" class="tw-auth-secondary danger" id="tw-logout-btn">Đăng xuất</button>
        </div>
      </div>
    `;
    document.body.appendChild(wrap);

    $('#tw-auth-close').addEventListener('click', closeModal);
    wrap.addEventListener('click', (e) => { if (e.target === wrap) closeModal(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

    wrap.querySelectorAll('.tw-auth-tab').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    $('#tw-auth-google').addEventListener('click', handleGoogleLogin);

    $('#tw-toggle-pw').addEventListener('click', () => {
      const inp = $('#tw-password');
      inp.type = inp.type === 'password' ? 'text' : 'password';
    });
    $('#tw-toggle-cpw').addEventListener('click', () => {
      const inp = $('#tw-cpw-new');
      inp.type = inp.type === 'password' ? 'text' : 'password';
    });

    $('#tw-password').addEventListener('input', (e) => updateStrengthUI(e.target.value, 'bar', 'rule'));
    $('#tw-cpw-new').addEventListener('input', (e) => updateStrengthUI(e.target.value, 'cbar', 'crule'));

    $('#tw-auth-form').addEventListener('submit', handleAuthSubmit);
    $('#tw-cpw-form').addEventListener('submit', handleChangePwSubmit);

    $('#tw-open-cpw').addEventListener('click', () => {
      forcedChange = false;
      showChangePwView(false);
    });
    $('#tw-cpw-cancel').addEventListener('click', () => {
      if (forcedChange) {
        saveSession(null);
        forcedChange = false;
      }
      openModal('login');
    });
    $('#tw-logout-btn').addEventListener('click', handleLogout);
  }

  function showAlert(sel, type, msg) {
    const el = $(sel);
    if (!el) return;
    el.className = `tw-auth-alert show ${type}`;
    el.textContent = msg;
  }

  function clearAlert(sel) {
    const el = $(sel);
    if (!el) return;
    el.className = 'tw-auth-alert';
    el.textContent = '';
  }

  function updateStrengthUI(pw, barAttr, ruleAttr) {
    const r = checkPasswordRules(pw);
    document.querySelectorAll(`[data-${barAttr}]`).forEach((b) => {
      const idx = Number(b.getAttribute(`data-${barAttr}`));
      b.className = 'tw-strength-bar';
      if (idx <= r.score && r.score > 0) b.classList.add(`s${r.score}`);
    });
    const labels = { len: '12+ ký tự', letter: 'Chữ cái', digit: 'Chữ số', special: 'Ký tự đặc biệt' };
    Object.keys(labels).forEach((k) => {
      const el = $(`[data-${ruleAttr}="${k}"]`);
      if (!el) return;
      el.classList.toggle('ok', Boolean(r[k]));
      el.textContent = `${r[k] ? '✓' : '○'} ${labels[k]}`;
    });
  }

  function switchTab(tab) {
    currentTab = tab === 'register' ? 'register' : 'login';
    clearAlert('#tw-auth-alert');
    document.querySelectorAll('.tw-auth-tab').forEach((b) => b.classList.toggle('active', b.dataset.tab === currentTab));
    const isReg = currentTab === 'register';
    $('#tw-register-extras').style.display = isReg ? 'block' : 'none';
    $('#tw-auth-title').textContent = isReg ? 'Tạo tài khoản mới' : 'Đăng nhập tài khoản';
    $('#tw-auth-submit').textContent = isReg ? 'Tạo tài khoản ↗' : 'Đăng nhập ↗';
    $('#tw-password').setAttribute('autocomplete', isReg ? 'new-password' : 'current-password');
    if (isReg) updateStrengthUI($('#tw-password').value, 'bar', 'rule');
  }

  function showChangePwView(expired) {
    const sess = loadSession();
    $('#tw-auth-body-forms').style.display = 'none';
    $('#tw-auth-profile').style.display = 'none';
    $('#tw-auth-change-pw').style.display = 'block';
    clearAlert('#tw-cpw-alert');
    $('#tw-cpw-old-wrap').style.display = isGoogleUser(sess) ? 'none' : 'block';
    $('#tw-cpw-title').textContent = expired ? 'Mật khẩu đã hết hạn (30 ngày)' : 'Đổi mật khẩu bảo mật';
    $('#tw-cpw-sub').textContent = expired
      ? `Tài khoản "${sess?.email || ''}" đã quá 30 ngày chưa đổi mật khẩu. Vui lòng cập nhật mật khẩu mới trên Supabase.`
      : `Cập nhật mật khẩu mới cho tài khoản "${sess?.email || ''}".`;
    $('#tw-cpw-old').value = '';
    $('#tw-cpw-new').value = '';
    updateStrengthUI('', 'cbar', 'crule');
  }

  function showProfileView(sess) {
    if (!sess) return;
    const isG = isGoogleUser(sess);
    const remain = Math.max(0, MAX_AGE_DAYS - daysSince(sess.passwordUpdatedAt));
    $('#tw-auth-body-forms').style.display = 'none';
    $('#tw-auth-change-pw').style.display = 'none';
    $('#tw-auth-profile').style.display = 'block';
    $('#tw-open-cpw').style.display = isG ? 'none' : 'block';
    $('#tw-profile-info').innerHTML = `
      <div class="tw-auth-profile-row"><span>Email</span><strong>${escHtml(sess.email)}</strong></div>
      ${isG
        ? '<div class="tw-auth-profile-row"><span>Xác thực</span><strong>Google OAuth</strong></div>'
        : `<div class="tw-auth-profile-row"><span>Đổi mật khẩu gần nhất</span><strong>${escHtml(formatDate(sess.passwordUpdatedAt))}</strong></div>
           <div class="tw-auth-profile-row"><span>Cần đổi sau</span><strong>${remain} ngày nữa</strong></div>`
      }
    `;
  }

  async function handleGoogleLogin() {
    clearAlert('#tw-auth-alert');
    const cfg = getCfg();
    if (!cfg.ready) return showAlert('#tw-auth-alert', 'err', 'Chưa tìm thấy cấu hình Supabase.');
    try {
      const { data } = await sbFetch('/auth/v1/settings');
      if (!data?.external?.google) {
        return showAlert('#tw-auth-alert', 'warn', 'Google OAuth chưa bật trên Supabase Dashboard. Hãy bật Authentication → Providers → Google và thêm URL https://techconghe.vercel.app.');
      }
      const redirectTo = encodeURIComponent(window.location.origin + window.location.pathname);
      window.location.href = `${cfg.url}/auth/v1/authorize?provider=google&redirect_to=${redirectTo}`;
    } catch (err) {
      showAlert('#tw-auth-alert', 'err', `Không kiểm tra được Google OAuth: ${err.message}`);
    }
  }

  async function handleAuthSubmit(e) {
    e.preventDefault();
    clearAlert('#tw-auth-alert');
    const email = $('#tw-username').value.trim().toLowerCase();
    const password = $('#tw-password').value;
    const submitBtn = $('#tw-auth-submit');

    if (!isValidEmail(email)) {
      return showAlert('#tw-auth-alert', 'err', 'Supabase Auth yêu cầu địa chỉ email hợp lệ (vd: ten@gmail.com).');
    }

    submitBtn.disabled = true;
    try {
      if (currentTab === 'register') {
        const r = checkPasswordRules(password);
        if (!r.valid) {
          return showAlert('#tw-auth-alert', 'err', 'Mật khẩu mới phải đạt đủ 4 tiêu chí: 12+ ký tự, chữ cái, chữ số và ký tự đặc biệt.');
        }
        const nowIso = new Date().toISOString();
        const { data } = await sbFetch('/auth/v1/signup', {
          method: 'POST',
          body: { email, password, data: { password_updated_at: nowIso } }
        });
        const token = data?.access_token || data?.session?.access_token || '';
        const refreshToken = data?.refresh_token || data?.session?.refresh_token || '';
        const user = data?.user || data?.session?.user;
        if (!token || !user) {
          return showAlert('#tw-auth-alert', 'ok', 'Đã gửi yêu cầu tạo tài khoản! Hãy mở email để xác nhận trước khi đăng nhập.');
        }
        await persistPasswordTimestamp(user.id, token, nowIso);
        const prof = await fetchProfileInfo(user.id, token);
        const sess = {
          token,
          refreshToken,
          userId: user.id,
          email: user.email || email,
          role: prof.role || 'client',
          provider: user.app_metadata?.provider || 'email',
          passwordUpdatedAt: Date.parse(nowIso),
          loginAt: Date.now()
        };
        saveSession(sess, data); authDirtyWithoutClient = !window.WebTTAuthSync?.findLiveClient?.();
        showProfileView(sess);
        return;
      }

      // Đăng nhập
      const { data } = await sbFetch('/auth/v1/token?grant_type=password', {
        method: 'POST',
        body: { email, password }
      });
      const token = data?.access_token || '';
      const refreshToken = data?.refresh_token || '';
      const user = data?.user;
      if (!token || !user) throw new Error('Supabase không trả phiên đăng nhập.');

      const prof = await fetchProfileInfo(user.id, token);
      let pwTs = resolvePasswordTs(user, prof.pwUpdatedAt);
      if (!pwTs) {
        const nowIso = new Date().toISOString();
        pwTs = Date.parse(nowIso);
        await persistPasswordTimestamp(user.id, token, nowIso);
        try { await sbFetch('/auth/v1/user', { method: 'PUT', token, body: { data: { password_updated_at: nowIso } } }); } catch {}
      }

      const sess = {
        token,
        refreshToken,
        userId: user.id,
        email: user.email || email,
        role: prof.role || 'client',
        provider: user.app_metadata?.provider || 'email',
        passwordUpdatedAt: pwTs,
        loginAt: Date.now()
      };
      saveSession(sess, data); authDirtyWithoutClient = !window.WebTTAuthSync?.findLiveClient?.();

      if (!isGoogleUser(sess) && daysSince(sess.passwordUpdatedAt) >= MAX_AGE_DAYS) {
        forcedChange = true;
        showChangePwView(true);
        showAlert('#tw-cpw-alert', 'warn', 'Đã quá 30 ngày kể từ lần đổi mật khẩu gần nhất.');
        return;
      }
      showProfileView(sess);
    } catch (err) {
      showAlert('#tw-auth-alert', 'err', `Lỗi đăng nhập/đăng ký: ${err.message}`);
    } finally {
      submitBtn.disabled = false;
    }
  }

  async function handleChangePwSubmit(e) {
    e.preventDefault();
    clearAlert('#tw-cpw-alert');
    const sess = loadSession();
    if (!sess?.token) return openModal('login');
    const oldPw = $('#tw-cpw-old').value;
    const newPw = $('#tw-cpw-new').value;
    const btn = $('#tw-cpw-submit');

    if (!checkPasswordRules(newPw).valid) {
      return showAlert('#tw-cpw-alert', 'err', 'Mật khẩu mới phải đạt đủ 4 tiêu chí (12+ ký tự, chữ cái, chữ số, ký tự đặc biệt).');
    }

    btn.disabled = true;
    try {
      let activeToken = sess.token;
      if (!isGoogleUser(sess)) {
        if (!oldPw) return showAlert('#tw-cpw-alert', 'err', 'Vui lòng nhập mật khẩu hiện tại.');
        if (oldPw === newPw) return showAlert('#tw-cpw-alert', 'err', 'Mật khẩu mới không được trùng mật khẩu cũ.');
        const { data: verify } = await sbFetch('/auth/v1/token?grant_type=password', {
          method: 'POST',
          body: { email: sess.email, password: oldPw }
        });
        if (!verify?.access_token) throw new Error('Mật khẩu hiện tại không đúng.');
        activeToken = verify.access_token;
      }
      const nowIso = new Date().toISOString();
      await sbFetch('/auth/v1/user', {
        method: 'PUT',
        token: activeToken,
        body: { password: newPw, data: { password_updated_at: nowIso } }
      });
      await persistPasswordTimestamp(sess.userId, activeToken, nowIso);
      const next = { ...sess, token: activeToken, passwordUpdatedAt: Date.parse(nowIso) };
      forcedChange = false;
      saveSession(next, { access_token: activeToken, refresh_token: sess.refreshToken, user: { id: sess.userId, email: sess.email } });
      showProfileView(next);
    } catch (err) {
      showAlert('#tw-cpw-alert', 'err', `Không đổi được mật khẩu: ${err.message}`);
    } finally {
      btn.disabled = false;
    }
  }

  async function handleLogout() {
    const sess = loadSession();
    if (sess?.token) {
      try { await sbFetch('/auth/v1/logout', { method: 'POST', token: sess.token }); } catch {}
    }
    forcedChange = false;
    authDirtyWithoutClient = !window.WebTTAuthSync?.findLiveClient?.();
    saveSession(null);
    closeModal();
  }

  async function consumeOAuthHashIfPresent() {
    const h = window.location.hash || '';
    if (!h.includes('access_token=')) return;
    const params = new URLSearchParams(h.replace(/^#/, ''));
    const token = params.get('access_token');
    const refreshToken = params.get('refresh_token') || '';
    if (!token) return;
    try {
      const { data: user } = await sbFetch('/auth/v1/user', { token });
      if (!user?.id) return;
      const prof = await fetchProfileInfo(user.id, token);
      const pwTs = resolvePasswordTs(user, prof.pwUpdatedAt) || Date.now();
      saveSession({ token, refreshToken, userId: user.id, email: user.email || '', role: prof.role || 'client', provider: user.app_metadata?.provider || 'google', passwordUpdatedAt: pwTs, loginAt: Date.now() }, { access_token: token, refresh_token: refreshToken, user });
      history.replaceState(null, '', window.location.pathname + window.location.search);
    } catch {}
  }

  try { window.__TW_OPEN_AUTH_MODAL = openModal; } catch (_) {}
  function openModal(tab = 'login') {
    buildModal();
    const sess = loadSession();
    if (sess?.token) {
      if (!isGoogleUser(sess) && daysSince(sess.passwordUpdatedAt) >= MAX_AGE_DAYS) {
        forcedChange = true;
        showChangePwView(true);
      } else {
        showProfileView(sess);
      }
    } else {
      $('#tw-auth-change-pw').style.display = 'none';
      $('#tw-auth-profile').style.display = 'none';
      $('#tw-auth-body-forms').style.display = 'block';
      switchTab(tab);
    }
    $('#tw-auth-backdrop').classList.add('open');
  }

  function closeModal() {
    const bd = $('#tw-auth-backdrop');
    if (bd) bd.classList.remove('open');
    if (authDirtyWithoutClient) {
      authDirtyWithoutClient = false;
      window.location.reload();
    }
  }

  function isExcludedNonAccountEl(el) {
    /* TW_MOBILE_ACCOUNT_EXCLUDE_FIX */
    if (el && (el.id === 'mobile-account-toggle' || el.id === 'account-toggle' || (el.classList && el.classList.contains('mobile-menu-account-toggle')) || (el.closest && el.closest('#mobile-account-toggle, #account-toggle, .mobile-menu-account-toggle')))) return false;

    if (!el) return true;
    if (el.classList.contains('tw-auth-trigger') || el.classList.contains('tw-fs-clear') || el.classList.contains('tw-fs-mic')) return true;
    if (el.id === 'mobile-account-toggle' || el.id === 'account-toggle' || (el.classList && el.classList.contains('mobile-menu-account-toggle'))) return false;
    if (el.closest('#tw-auth-backdrop, #tw-portal-backdrop, .tw-fs-popup, .tw-fs-pill')) return true;
    const svg = el.querySelector('svg');
    const useEl = el.querySelector('use');
    const attrs = [
      el.id || '',
      typeof el.className === 'string' ? el.className : (el.getAttribute('class') || ''),
      el.getAttribute('aria-label') || '',
      el.getAttribute('title') || '',
      el.getAttribute('data-action') || '',
      el.getAttribute('data-target') || '',
      el.getAttribute('data-modal') || '',
      el.getAttribute('aria-controls') || '',
      el.getAttribute('href') || '',
      svg ? (svg.getAttribute('class') || '') : '',
      svg ? (svg.getAttribute('data-lucide') || '') : '',
      svg ? (svg.getAttribute('data-icon') || '') : '',
      useEl ? ((useEl.getAttribute('href') || useEl.getAttribute('xlink:href')) || '') : ''
    ].join(' ').toLowerCase();
    return /(search|tim[\s_-]*kiem|tìm[\s_-]*kiếm|\btìm\b|filter|\blọc\b|menu|hamburger|sidebar|drawer|nav-toggle|cart|giỏ|bell|notif|thong[\s_-]*bao|thông[\s_-]*báo|cookie|setting|cai[\s_-]*dat|cài[\s_-]*đặt|chevron|arrow|voice|\blang\b|\blanguage\b|ngon[\s_-]*ngu|ngôn[\s_-]*ngữ|\btheme\b|\bdark\b|\blight\b|\bsun\b|\bmoon\b|\bhome\b|trang[\s_-]*chu|trang[\s_-]*chủ|\bshare\b|chia[\s_-]*sẻ|\bclose\b|\bđóng\b|\bclear\b|\bxóa\b|\bmic\b|\bback\b|\bnext\b|\bprev\b|\bfind\b)/i.test(attrs);
  }

  function isExplicitAccountEl(el) {
    const svg = el.querySelector('svg');
    const useEl = el.querySelector('use');
    const attrs = [
      el.id || '',
      typeof el.className === 'string' ? el.className : (el.getAttribute('class') || ''),
      el.getAttribute('aria-label') || '',
      el.getAttribute('title') || '',
      el.getAttribute('data-action') || '',
      el.getAttribute('data-modal') || '',
      el.getAttribute('href') || '',
      svg ? (svg.getAttribute('data-lucide') || '') : '',
      svg ? (svg.getAttribute('data-icon') || '') : '',
      useEl ? ((useEl.getAttribute('href') || useEl.getAttribute('xlink:href')) || '') : ''
    ].join(' ').toLowerCase();
    return /(account|profile|user|login|signin|sign-in|auth|member|tai[\s_-]*khoan|tài[\s_-]*khoản|dang[\s_-]*nhap|đăng[\s_-]*nhập|login\.html)/i.test(attrs);
  }

  function looksLikePersonSvg(el) {
    const svg = el.querySelector('svg');
    if (!svg || el.textContent.trim().length !== 0) return false;
    const circles = svg.querySelectorAll('circle');
    const paths = svg.querySelectorAll('path');
    const lines = svg.querySelectorAll('line');
    // Loại trừ icon kính lúp (circle + line chéo hoặc tròng kính lớn)
    if (circles.length === 1 && paths.length === 0 && lines.length >= 1) return false;
    const vb = (svg.getAttribute('viewBox') || '0 0 24 24').trim().split(/[\s,]+/).map(Number);
    const vbW = (vb.length === 4 && vb[2] > 0) ? vb[2] : 24;
    const vbH = (vb.length === 4 && vb[3] > 0) ? vb[3] : 24;
    if (circles.length >= 1) {
      const c = circles[0];
      const r = parseFloat(c.getAttribute('r') || '0');
      const cy = parseFloat(c.getAttribute('cy') || '0');
      if (r > 0 && r / vbW >= 0.24) return false;
      if (cy > 0 && cy / vbH > 0.45 && paths.length <= 1) return false;
    }
    if (circles.length === 1 && paths.length === 1) {
      const d = paths[0].getAttribute('d') || '';
      return /[acqsACQS]/.test(d);
    }
    return circles.length >= 1 && paths.length >= 2;
  }

  function findUserIconButtons() {
    const candidates = [...document.querySelectorAll('header button, header a, nav button, nav a, [role="banner"] button, [role="banner"] a')];
    const explicit = new Set();
    for (const el of candidates) {
      if (isExcludedNonAccountEl(el)) continue;
      if (isExplicitAccountEl(el)) explicit.add(el);
    }
    // Đã thấy đúng nút tài khoản theo thuộc tính rõ ràng thì KHÔNG đoán SVG nữa
    if (explicit.size > 0) return [...explicit];
    const fallback = new Set();
    for (const el of candidates) {
      if (isExcludedNonAccountEl(el)) continue;
      if (looksLikePersonSvg(el)) fallback.add(el);
    }
    return [...fallback];
  }

  function refreshTriggerUI() {
    const sess = loadSession();
    const valid = Boolean(sess?.token);
    document.querySelectorAll('.tw-user-bound').forEach((el) => {
      el.classList.toggle('is-signed-in', valid);
      el.title = valid ? sess.email : 'Đăng nhập / Tạo tài khoản';
    });
    document.querySelectorAll('.tw-auth-trigger').forEach((btn) => {
      btn.textContent = valid ? 'Tài khoản' : 'Đăng nhập';
    });
  }

  function bindHeaderUserIcons() {
    document.querySelectorAll('.tw-user-bound').forEach((el) => {
      if (isExcludedNonAccountEl(el)) {
        el.classList.remove('tw-user-bound', 'is-signed-in');
        delete el.dataset.twAuthBound;
      }
    });
    const btns = findUserIconButtons();
    if (btns.length > 0) {
      document.querySelectorAll('.tw-auth-trigger').forEach((b) => b.remove());
      btns.forEach((btn) => {
        if (btn.dataset.twAuthBound) return;
        btn.dataset.twAuthBound = '1';
        btn.classList.add('tw-user-bound');
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          openModal('login');
        }, true);
      });
      refreshTriggerUI();
      return;
    }
    if ($('.tw-auth-trigger')) return;
    const header = $('header') || $('.site-header') || $('nav');
    if (!header) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'tw-auth-trigger';
    btn.addEventListener('click', () => openModal('login'));
    const target = header.querySelector('.header-actions, .flex.items-center.gap-2, .flex.items-center.gap-3') || header;
    target.appendChild(btn);
    refreshTriggerUI();
  }

  window.addEventListener('webtt:auth-changed', refreshTriggerUI);
  window.ThanhWindAuth = {
    open: openModal,
    close: closeModal,
    getSession: loadSession,
    saveSession,
    sbFetch,
    fetchProfileInfo,
    refreshTriggerUI
  };

  async function init() {
    if (window.WebTTAuthSync?.reconcileOnBoot) window.WebTTAuthSync.reconcileOnBoot();
    buildModal();
    await consumeOAuthHashIfPresent();
    bindHeaderUserIcons();
    setTimeout(bindHeaderUserIcons, 350);
    setTimeout(bindHeaderUserIcons, 1200);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  /* TW_MOBILE_ACCOUNT_CAPTURE_FIX */
  document.addEventListener('click', (e) => {
    const btn = e.target && e.target.closest ? e.target.closest('#mobile-account-toggle, #account-toggle, .mobile-menu-account-toggle') : null;
    if (!btn) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    const drawer = document.getElementById('mobile-menu-panel');
    const drawerBd = document.getElementById('mobile-menu-backdrop');
    const drawerToggle = document.getElementById('mobile-menu-toggle');
    if (drawer && !drawer.classList.contains('hidden')) {
      drawer.classList.remove('is-open', 'is-closing');
      drawer.classList.add('hidden');
      if (drawerBd) {
        drawerBd.classList.remove('is-open', 'is-closing');
        drawerBd.classList.add('hidden');
      }
      if (drawerToggle) drawerToggle.setAttribute('aria-expanded', 'false');
    }
    const oldModal = document.getElementById('account-modal');
    if (oldModal) {
      oldModal.classList.add('hidden');
      oldModal.classList.remove('flex');
    }
    document.body.style.overflow = '';
    openModal('login');
  }, true);
})();
/* TW_MOBILE_LOGIN_V2_START */
(function initTwMobileLoginV2() {
  if (window.__TW_MOBILE_LOGIN_V2_READY) return;
  window.__TW_MOBILE_LOGIN_V2_READY = true;

  var lastMobileAuthTapAt = 0;
  var lastAuthOpenedAt = 0;
  var openingProgrammatically = false;
  var backdropObserver = null;

  function safeClassStr(el) {
    if (!el) return '';
    if (typeof el.className === 'string') return el.className;
    if (el.getAttribute) return el.getAttribute('class') || '';
    return '';
  }

  function isInsideAuthUi(el) {
    if (!el || typeof el.closest !== 'function') return false;
    return !!el.closest('#tw-auth-backdrop, .tw-auth-modal, .tw-auth-card');
  }

  function findMobileAuthTrigger(target) {
    if (!target || typeof target.closest !== 'function') return null;
    if (isInsideAuthUi(target)) return null;

    // 1. Khop truc tiep ID/class chuan cua du an
    var direct = target.closest('#mobile-account-toggle, .mobile-menu-account-toggle, [data-tw-auth-trigger]');
    if (direct) return direct;

    // 2. Fallback: bat nut/link dang nhap nam trong menu di dong
    var inMobileMenu = target.closest('#mobile-menu-panel, .mobile-menu-panel, #mobile-menu, .mobile-menu, .mobile-drawer');
    if (!inMobileMenu) return null;

    var clickable = target.closest('button, a, [role="button"]');
    if (!clickable) return null;

    var hint = (
      (clickable.id || '') + ' ' +
      safeClassStr(clickable) + ' ' +
      (clickable.getAttribute('data-i18n') || '') + ' ' +
      (clickable.textContent || '')
    ).toLowerCase();

    if (/(search|lang|theme|dark|light|close|terms|policy|điều khoản|dieu khoan|chính sách|chinh sach|ngôn ngữ|ngon ngu)/i.test(hint)) {
      return null;
    }
    if (/(account|auth|login|signin|sign-in|register|signup|sign-up|đăng nhập|dang nhap|tạo tài khoản|tao tai khoan|đăng ký|dang ky)/i.test(hint)) {
      return clickable;
    }
    return null;
  }

  function closeMobileMenu() {
    var panels = document.querySelectorAll('#mobile-menu-panel, .mobile-menu-panel');
    for (var i = 0; i < panels.length; i++) {
      var panel = panels[i];
      panel.classList.remove('open', 'active', 'show', 'is-open', 'visible');
      panel.setAttribute('aria-hidden', 'true');
      if (panel.style && panel.style.display === 'block') panel.style.display = '';
    }
    var toggles = document.querySelectorAll('#mobile-menu-toggle, .mobile-menu-toggle, [aria-controls="mobile-menu-panel"]');
    for (var j = 0; j < toggles.length; j++) {
      toggles[j].classList.remove('open', 'active', 'is-open');
      toggles[j].setAttribute('aria-expanded', 'false');
    }
    var overlays = document.querySelectorAll('#mobile-menu-backdrop, #mobile-menu-overlay, .mobile-menu-backdrop, .mobile-menu-overlay');
    for (var k = 0; k < overlays.length; k++) {
      overlays[k].classList.remove('open', 'active', 'show', 'is-open');
      overlays[k].setAttribute('aria-hidden', 'true');
    }
    document.body.classList.remove('menu-open', 'mobile-menu-open', 'no-scroll');
    document.body.style.overflow = '';
    document.documentElement.style.overflow = '';
  }

  function suppressLegacyAccountModal() {
    var legacy = document.getElementById('account-modal');
    if (!legacy) return;
    legacy.classList.remove('open', 'active', 'show', 'is-open', 'visible');
    legacy.setAttribute('aria-hidden', 'true');
    try { legacy.hidden = true; } catch (_) {}
    if (legacy.style && legacy.style.setProperty) {
      legacy.style.setProperty('display', 'none', 'important');
    }
  }

  function closeTwAuthBackdrop() {
    var backdrop = document.getElementById('tw-auth-backdrop');
    if (backdrop) {
      backdrop.classList.remove('tw-force-visible', 'open', 'active', 'show', 'is-open', 'visible');
      backdrop.setAttribute('aria-hidden', 'true');
      try { backdrop.hidden = true; } catch (_) {}
      if (backdrop.style) {
        backdrop.style.removeProperty('display');
        backdrop.style.removeProperty('opacity');
        backdrop.style.removeProperty('visibility');
        backdrop.style.removeProperty('pointer-events');
      }
    }
    document.body.classList.remove('tw-auth-open');
    document.body.style.overflow = '';
    document.documentElement.style.overflow = '';
  }

  function activateAuthTab(backdrop, mode) {
    if (!backdrop) return;
    var targetTab = mode === 'register' ? 'register' : 'login';
    var sel = targetTab === 'register'
      ? '[data-tab="register"], [data-auth-tab="register"], [data-mode="register"], #tw-tab-register, [data-tab="signup"], [data-auth-tab="signup"]'
      : '[data-tab="login"], [data-auth-tab="login"], [data-mode="login"], #tw-tab-login, [data-tab="signin"], [data-auth-tab="signin"]';
    var tabBtn = backdrop.querySelector(sel);
    if (!tabBtn) {
      var btns = backdrop.querySelectorAll('button, [role="tab"]');
      for (var i = 0; i < btns.length; i++) {
        var txt = (btns[i].textContent || '').trim().toLowerCase();
        if (targetTab === 'register' && /^(tạo tài khoản|đăng ký|sign up|create account|register)/.test(txt)) {
          tabBtn = btns[i];
          break;
        }
        if (targetTab === 'login' && /^(đăng nhập|sign in|log in|login)/.test(txt)) {
          tabBtn = btns[i];
          break;
        }
      }
    }
    if (tabBtn && typeof tabBtn.click === 'function') {
      var isAlreadyActive = tabBtn.classList.contains('active') || tabBtn.getAttribute('aria-selected') === 'true';
      if (!isAlreadyActive) {
        openingProgrammatically = true;
        try { tabBtn.click(); } catch (_) {}
        openingProgrammatically = false;
      }
    }
  }

  function attachBackdropObserver(backdrop) {
    if (!backdrop || backdropObserver || typeof MutationObserver !== 'function') return;
    backdropObserver = new MutationObserver(function () {
      if (!backdrop.classList.contains('tw-force-visible')) return;
      // Chi cho phep tu go tw-force-visible sau 450ms (de tranh conflict khi dang mo & de login thanh cong dong sach)
      if (Date.now() - lastAuthOpenedAt < 450) return;
      var hiddenNow = backdrop.hasAttribute('hidden') || backdrop.getAttribute('aria-hidden') === 'true';
      if (hiddenNow) {
        backdrop.classList.remove('tw-force-visible');
        document.body.classList.remove('tw-auth-open');
        document.body.style.overflow = '';
        document.documentElement.style.overflow = '';
      }
    });
    backdropObserver.observe(backdrop, { attributes: true, attributeFilter: ['hidden', 'aria-hidden'] });
  }

  function showBackdropVisible(backdrop, mode) {
    if (!backdrop) return false;
    // Dua ra truc tiep duoi document.body de khong bao gio bi ket z-index trong header/nav tren iOS Safari
    if (backdrop.parentNode && backdrop.parentNode !== document.body) {
      try { document.body.appendChild(backdrop); } catch (_) {}
    }
    lastAuthOpenedAt = Date.now();
    try { backdrop.hidden = false; } catch (_) {}
    backdrop.removeAttribute('hidden');
    backdrop.setAttribute('aria-hidden', 'false');
    backdrop.classList.add('open', 'active', 'show', 'is-open', 'tw-force-visible');
    document.body.classList.add('tw-auth-open');
    attachBackdropObserver(backdrop);
    activateAuthTab(backdrop, mode);
    return true;
  }

  function openTwAuth(mode) {
    suppressLegacyAccountModal();
    document.body.classList.add('tw-auth-open');

    if (typeof window.__TW_OPEN_AUTH_MODAL === 'function') {
      try { window.__TW_OPEN_AUTH_MODAL(mode); } catch (_) {}
    }

    var backdrop = document.getElementById('tw-auth-backdrop');
    if (!backdrop) {
      var desktopToggle = document.getElementById('account-toggle');
      if (desktopToggle && typeof desktopToggle.click === 'function') {
        openingProgrammatically = true;
        try { desktopToggle.click(); } catch (_) {}
        openingProgrammatically = false;
        backdrop = document.getElementById('tw-auth-backdrop');
      }
    }

    if (backdrop) {
      showBackdropVisible(backdrop, mode);
    }

    // Kiem tra lai mot nhip ngan phong truong hop DOM duoc tao bat dong bo
    [60, 220].forEach(function (delay) {
      setTimeout(function () {
        suppressLegacyAccountModal();
        var bd = document.getElementById('tw-auth-backdrop');
        if (bd && !bd.classList.contains('tw-force-visible') && Date.now() - lastMobileAuthTapAt < 800) {
          showBackdropVisible(bd, mode);
        }
      }, delay);
    });
  }

  // Ghi nhan thoi diem cham de chan legacy #account-modal ngay ca khi app.js bat pointer/touch
  ['pointerdown', 'touchstart'].forEach(function (evtName) {
    window.addEventListener(evtName, function (e) {
      if (findMobileAuthTrigger(e.target)) {
        lastMobileAuthTapAt = Date.now();
      }
    }, { capture: true, passive: true });
  });

  // Chan click o muc window (capture) — chay som nhat truoc moi listener khac
  window.addEventListener('click', function (e) {
    if (openingProgrammatically) return;

    var trigger = findMobileAuthTrigger(e.target);
    if (trigger) {
      lastMobileAuthTapAt = Date.now();
      e.preventDefault();
      e.stopPropagation();
      if (typeof e.stopImmediatePropagation === 'function') {
        e.stopImmediatePropagation();
      }

      var modeHint = ((trigger.getAttribute('data-auth-mode') || '') + ' ' + (trigger.textContent || '')).toLowerCase();
      var mode = /(register|signup|sign-up|tạo tài khoản|tao tai khoan|đăng ký|dang ky)/i.test(modeHint) ? 'register' : 'login';

      closeMobileMenu();
      suppressLegacyAccountModal();

      // Tre 40ms de cham cu tren iOS Safari khong bien thanh ghost-tap tu dong dong modal
      setTimeout(function () {
        openTwAuth(mode);
      }, 40);
      return;
    }

    var backdrop = document.getElementById('tw-auth-backdrop');
    if (backdrop && (backdrop.classList.contains('tw-force-visible') || document.body.classList.contains('tw-auth-open'))) {
      // Chong ghost-tap tren nen backdrop trong 450ms dau sau khi mo
      if (e.target === backdrop && Date.now() - lastAuthOpenedAt < 450) {
        e.preventDefault();
        e.stopPropagation();
        if (typeof e.stopImmediatePropagation === 'function') {
          e.stopImmediatePropagation();
        }
        return;
      }

      var isCloseBtn = e.target && e.target.closest && e.target.closest('.tw-auth-close, [data-tw-auth-close], .modal-close, .close-btn, [aria-label*="đóng" i], [aria-label*="close" i]');
      if (e.target === backdrop || isCloseBtn) {
        setTimeout(function () {
          closeTwAuthBackdrop();
        }, 70);
      }
    }
  }, true);

  // Dong modal bang phim Escape
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && document.body.classList.contains('tw-auth-open')) {
      closeTwAuthBackdrop();
    }
  });

  // Giam sat #account-modal cu: neu vua bam nut dang nhap mobile thi khong cho popup cu hien de len
  function observeLegacyModal() {
    var legacy = document.getElementById('account-modal');
    if (!legacy || typeof MutationObserver !== 'function') return;
    var obs = new MutationObserver(function () {
      if (Date.now() - lastMobileAuthTapAt < 1500 || document.body.classList.contains('tw-auth-open')) {
        var cs = getComputedStyle(legacy);
        if (cs.display !== 'none' || legacy.classList.contains('open') || legacy.classList.contains('active') || legacy.classList.contains('show')) {
          suppressLegacyAccountModal();
        }
      }
    });
    obs.observe(legacy, { attributes: true, attributeFilter: ['class', 'style', 'aria-hidden', 'hidden'] });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', observeLegacyModal);
  } else {
    observeLegacyModal();
  }
})();
/* TW_MOBILE_LOGIN_V2_END */
