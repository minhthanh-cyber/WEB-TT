(() => {
  'use strict';

  const USERS_KEY = 'thanhwind_users_v1';
  const SESSION_KEY = 'thanhwind_session_v1';
  const MAX_AGE_DAYS = 30;
  const DAY_MS = 24 * 60 * 60 * 1000;

  let currentTab = 'login';
  let forcedChangeUser = null;

  const $ = (sel, root = document) => root.querySelector(sel);

  function loadUsers() {
    try { return JSON.parse(localStorage.getItem(USERS_KEY) || '{}') || {}; }
    catch { return {}; }
  }
  function saveUsers(u) { localStorage.setItem(USERS_KEY, JSON.stringify(u)); }
  function loadSession() {
    try { return JSON.parse(localStorage.getItem(SESSION_KEY) || 'null'); }
    catch { return null; }
  }
  function saveSession(s) {
    if (!s) localStorage.removeItem(SESSION_KEY);
    else localStorage.setItem(SESSION_KEY, JSON.stringify(s));
  }

  function randomSalt() {
    const arr = new Uint8Array(16);
    crypto.getRandomValues(arr);
    return Array.from(arr, (b) => b.toString(16).padStart(2, '0')).join('');
  }

  async function hashPassword(password, salt) {
    const data = new TextEncoder().encode(`${salt}:${password}`);
    const digest = await crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('');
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
    return Math.floor((Date.now() - Number(ts || 0)) / DAY_MS);
  }

  function formatDate(ts) {
    try { return new Date(ts).toLocaleDateString('vi-VN'); }
    catch { return ''; }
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
          <p class="tw-auth-sub" id="tw-auth-sub">Đăng nhập để lưu thiết bị yêu thích và quản lý tài khoản của bạn. Mỗi tài khoản bắt buộc đổi mật khẩu định kỳ sau <strong>30 ngày</strong>.</p>

          <div class="tw-auth-tabs" role="tablist">
            <button type="button" class="tw-auth-tab active" data-tab="login">Đăng nhập</button>
            <button type="button" class="tw-auth-tab" data-tab="register">Tạo tài khoản</button>
          </div>

          <div class="tw-auth-alert" id="tw-auth-alert"></div>

          <form id="tw-auth-form" autocomplete="on" novalidate>
            <div class="tw-auth-field">
              <label class="tw-auth-label" for="tw-username">Tên tài khoản</label>
              <input class="tw-auth-input" id="tw-username" name="username" type="text" placeholder="Chữ thường, số hoặc dấu gạch dưới" autocomplete="username" />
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

            <p class="tw-auth-note">Dùng mật khẩu riêng từ 12 ký tự, bắt buộc đổi lại mỗi <strong>30 ngày</strong> để bảo mật. Xem <a href="./privacy-policy.html">Chính sách bảo mật</a>.</p>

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
          <p class="tw-auth-sub" id="tw-cpw-sub">Tài khoản của bạn đã quá 30 ngày chưa đổi mật khẩu. Vui lòng tạo mật khẩu mới để tiếp tục sử dụng.</p>
          <div class="tw-auth-alert" id="tw-cpw-alert"></div>
          <form id="tw-cpw-form" novalidate>
            <div class="tw-auth-field">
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
            <button type="submit" class="tw-auth-submit">Cập nhật mật khẩu ↗</button>
            <button type="button" class="tw-auth-secondary" id="tw-cpw-cancel">Hủy / Đăng xuất</button>
          </form>
        </div>

        <div id="tw-auth-profile" style="display:none;">
          <h2 class="tw-auth-title">Tài khoản của bạn</h2>
          <p class="tw-auth-sub">Mật khẩu được bảo vệ bằng chuẩn đổi định kỳ 30 ngày.</p>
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

    $('#tw-auth-google').addEventListener('click', () => {
      showAlert('#tw-auth-alert', 'warn', 'Đăng nhập Google/Gmail cần kết nối backend OAuth (Firebase/Supabase). Hiện bạn có thể đăng nhập hoặc tạo tài khoản trực tiếp ở trên.');
    });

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
      const s = loadSession();
      if (!s) return;
      forcedChangeUser = s.username;
      showChangePwView(false);
    });
    $('#tw-cpw-cancel').addEventListener('click', () => {
      const s = loadSession();
      if (s && forcedChangeUser && daysSince(loadUsers()[forcedChangeUser]?.passwordUpdatedAt) >= MAX_AGE_DAYS) {
        saveSession(null);
        refreshTriggerUI();
      }
      forcedChangeUser = null;
      openModal('login');
    });
    $('#tw-logout-btn').addEventListener('click', () => {
      saveSession(null);
      refreshTriggerUI();
      closeModal();
    });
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
    $('#tw-auth-body-forms').style.display = 'none';
    $('#tw-auth-profile').style.display = 'none';
    $('#tw-auth-change-pw').style.display = 'block';
    clearAlert('#tw-cpw-alert');
    $('#tw-cpw-title').textContent = expired ? 'Mật khẩu đã hết hạn (30 ngày)' : 'Đổi mật khẩu bảo mật';
    $('#tw-cpw-sub').textContent = expired
      ? `Tài khoản "${forcedChangeUser}" đã sử dụng mật khẩu quá 30 ngày. Vui lòng cập nhật mật khẩu mới để tiếp tục sử dụng.`
      : `Cập nhật mật khẩu mới cho tài khoản "${forcedChangeUser}".`;
    $('#tw-cpw-old').value = '';
    $('#tw-cpw-new').value = '';
    updateStrengthUI('', 'cbar', 'crule');
  }

  function showProfileView(username) {
    const users = loadUsers();
    const u = users[username];
    if (!u) return openModal('login');
    const remain = Math.max(0, MAX_AGE_DAYS - daysSince(u.passwordUpdatedAt));
    $('#tw-auth-body-forms').style.display = 'none';
    $('#tw-auth-change-pw').style.display = 'none';
    $('#tw-auth-profile').style.display = 'block';
    $('#tw-profile-info').innerHTML = `
      <div class="tw-auth-profile-row"><span>Tên tài khoản</span><strong>${username}</strong></div>
      <div class="tw-auth-profile-row"><span>Ngày đổi mật khẩu gần nhất</span><strong>${formatDate(u.passwordUpdatedAt)}</strong></div>
      <div class="tw-auth-profile-row"><span>Cần đổi mật khẩu sau</span><strong>${remain} ngày nữa</strong></div>
    `;
  }

  async function handleAuthSubmit(e) {
    e.preventDefault();
    clearAlert('#tw-auth-alert');
    const username = $('#tw-username').value.trim();
    const password = $('#tw-password').value;

    if (!/^[a-z0-9_]{3,24}$/.test(username)) {
      return showAlert('#tw-auth-alert', 'err', 'Tên tài khoản chỉ gồm chữ thường, số hoặc dấu gạch dưới (3–24 ký tự).');
    }

    const users = loadUsers();
    if (currentTab === 'register') {
      if (users[username]) {
        return showAlert('#tw-auth-alert', 'err', 'Tên tài khoản này đã tồn tại. Vui lòng chọn tên khác.');
      }
      const r = checkPasswordRules(password);
      if (!r.valid) {
        return showAlert('#tw-auth-alert', 'err', 'Mật khẩu mới phải đạt đủ 4 tiêu chí: 12+ ký tự, chữ cái, chữ số và ký tự đặc biệt.');
      }
      const salt = randomSalt();
      const hash = await hashPassword(password, salt);
      const now = Date.now();
      users[username] = { salt, hash, createdAt: now, passwordUpdatedAt: now };
      saveUsers(users);
      saveSession({ username, loginAt: now });
      refreshTriggerUI();
      showAlert('#tw-auth-alert', 'ok', 'Tạo tài khoản thành công! Chu kỳ đổi mật khẩu tiếp theo là sau 30 ngày.');
      setTimeout(() => showProfileView(username), 600);
      return;
    }

    const user = users[username];
    if (!user) return showAlert('#tw-auth-alert', 'err', 'Tài khoản không tồn tại hoặc chưa được đăng ký.');
    const hash = await hashPassword(password, user.salt);
    if (hash !== user.hash) return showAlert('#tw-auth-alert', 'err', 'Mật khẩu chưa chính xác.');

    if (daysSince(user.passwordUpdatedAt) >= MAX_AGE_DAYS) {
      forcedChangeUser = username;
      showChangePwView(true);
      showAlert('#tw-cpw-alert', 'warn', 'Đã quá 30 ngày kể từ lần đổi mật khẩu gần nhất.');
      return;
    }

    saveSession({ username, loginAt: Date.now() });
    refreshTriggerUI();
    showProfileView(username);
  }

  async function handleChangePwSubmit(e) {
    e.preventDefault();
    clearAlert('#tw-cpw-alert');
    const users = loadUsers();
    const u = users[forcedChangeUser];
    if (!u) return;

    const oldPw = $('#tw-cpw-old').value;
    const newPw = $('#tw-cpw-new').value;
    const oldHash = await hashPassword(oldPw, u.salt);
    if (oldHash !== u.hash) return showAlert('#tw-cpw-alert', 'err', 'Mật khẩu hiện tại không đúng.');
    if (oldPw === newPw) return showAlert('#tw-cpw-alert', 'err', 'Mật khẩu mới không được trùng mật khẩu cũ.');
    if (!checkPasswordRules(newPw).valid) {
      return showAlert('#tw-cpw-alert', 'err', 'Mật khẩu mới phải đạt đủ 4 tiêu chí bảo mật (12+ ký tự, chữ cái, chữ số, ký tự đặc biệt).');
    }

    const salt = randomSalt();
    const hash = await hashPassword(newPw, salt);
    const now = Date.now();
    users[forcedChangeUser] = { ...u, salt, hash, passwordUpdatedAt: now };
    saveUsers(users);
    saveSession({ username: forcedChangeUser, loginAt: now });
    refreshTriggerUI();
    const who = forcedChangeUser;
    forcedChangeUser = null;
    showProfileView(who);
  }

  function closeSupabasePopover() {
    const pop = $('#tw-supabase-account-pop');
    if (pop) pop.remove();
  }

  async function openSupabasePopover(anchorEl) {
    const existing = $('#tw-supabase-account-pop');
    if (existing) {
      closeSupabasePopover();
      return;
    }

    const sb = window.ThanhWindSupabase;
    const session = await sb.getSession().catch(() => null);
    let profile = null;
    if (session?.user) {
      profile = await sb.getCurrentProfile().catch(() => null);
    }

    const pop = document.createElement('div');
    pop.id = 'tw-supabase-account-pop';
    pop.className = 'tw-account-menu-popover';
    pop.setAttribute('role', 'menu');

    const safeName = sb.utils.escapeHtml(
      profile?.display_name || session?.user?.email?.split('@')[0] || 'Thành viên Thanh Wind',
    );
    const safeRole = profile?.role === 'admin' ? 'Quản trị viên' : 'Thành viên';

    if (session?.user) {
      pop.innerHTML = `
        <div class="tw-account-menu-head">
          <div class="tw-account-menu-name">${safeName}</div>
          <div class="tw-account-menu-sub">${safeRole}</div>
        </div>
        <a href="/account.html" class="tw-account-menu-item" role="menuitem">Hồ sơ & Đánh giá của tôi</a>
        <a href="/feedback.html" class="tw-account-menu-item" role="menuitem">Góp ý & Đánh giá website</a>
        <button type="button" class="tw-account-menu-item tw-account-menu-item--danger" id="tw-sb-logout" role="menuitem">Đăng xuất</button>
      `;
    } else {
      pop.innerHTML = `
        <div class="tw-account-menu-head">
          <div class="tw-account-menu-name">Tài khoản Thanh Wind</div>
          <div class="tw-account-menu-sub">Lướt xem tự do · Đăng nhập để đánh giá</div>
        </div>
        <a href="/login.html" class="tw-account-menu-item" role="menuitem">Đăng nhập</a>
        <a href="/login.html?tab=register" class="tw-account-menu-item" role="menuitem">Tạo tài khoản mới</a>
        <a href="/feedback.html" class="tw-account-menu-item" role="menuitem">Góp ý & Đánh giá website</a>
      `;
    }

    document.body.appendChild(pop);

    const rect = anchorEl?.getBoundingClientRect?.();
    if (rect) {
      const popWidth = 248;
      const left = Math.max(12, Math.min(window.innerWidth - popWidth - 12, rect.right - popWidth));
      const top = Math.min(window.innerHeight - 220, rect.bottom + 8);
      pop.style.left = `${left}px`;
      pop.style.top = `${top}px`;
    } else {
      pop.style.right = '16px';
      pop.style.top = '68px';
    }

    const logoutBtn = pop.querySelector('#tw-sb-logout');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', async () => {
        await sb.signOut().catch(() => {});
        closeSupabasePopover();
        refreshTriggerUI();
      });
    }

    const onOutside = (ev) => {
      if (!pop.contains(ev.target) && (!anchorEl || !anchorEl.contains(ev.target))) {
        closeSupabasePopover();
        document.removeEventListener('click', onOutside, true);
      }
    };
    setTimeout(() => document.addEventListener('click', onOutside, true), 0);
  }

  function openModal(tab = 'login', anchorEl = null) {
    if (window.ThanhWindSupabase?.isConfigured?.()) {
      openSupabasePopover(anchorEl);
      return;
    }
    buildModal();
    const s = loadSession();
    const users = loadUsers();
    if (s && users[s.username]) {
      if (daysSince(users[s.username].passwordUpdatedAt) >= MAX_AGE_DAYS) {
        forcedChangeUser = s.username;
        showChangePwView(true);
      } else {
        showProfileView(s.username);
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
  }

  function findUserIconButtons() {
    const matches = new Set();
    document.querySelectorAll('header button, header a, nav button, nav a, [role="banner"] button, [role="banner"] a').forEach((el) => {
      if (el.classList.contains('tw-auth-trigger')) return;
      const aria = (el.getAttribute('aria-label') || el.getAttribute('title') || el.dataset.action || '').toLowerCase();
      if (/account|profile|user|login|auth|tài khoản|đăng nhập/i.test(aria)) {
        matches.add(el);
        return;
      }
      const svg = el.querySelector('svg');
      if (svg && el.textContent.trim().length === 0) {
        const paths = svg.querySelectorAll('path, circle');
        if (paths.length >= 2 && svg.querySelector('circle')) {
          matches.add(el);
        }
      }
    });
    return [...matches];
  }

  async function refreshTriggerUI() {
    let valid = false;
    let label = 'Đăng nhập / Tạo tài khoản';

    if (window.ThanhWindSupabase?.isConfigured?.()) {
      const session = await window.ThanhWindSupabase.getSession().catch(() => null);
      if (session?.user) {
        valid = true;
        label = `Tài khoản: ${session.user.email?.split('@')[0] || 'Thành viên'}`;
      }
    } else {
      const s = loadSession();
      valid = Boolean(s && loadUsers()[s.username]);
      if (valid) label = `Tài khoản: ${s.username}`;
    }

    document.querySelectorAll('.tw-user-bound').forEach((el) => {
      el.classList.toggle('is-signed-in', valid);
      el.title = label;
    });
    document.querySelectorAll('.tw-auth-trigger').forEach((btn) => {
      btn.innerHTML = valid
        ? `<span class="tw-dot"></span><span>Tài khoản</span>`
        : `<span>Đăng nhập</span>`;
    });
  }

  function bindHeaderUserIcons() {
    const btns = findUserIconButtons();
    if (btns.length > 0) {
      // Xóa nút chữ "Đăng nhập" rời nếu đã có icon người
      document.querySelectorAll('.tw-auth-trigger').forEach((b) => b.remove());
      btns.forEach((btn) => {
        if (btn.dataset.twAuthBound) return;
        btn.dataset.twAuthBound = '1';
        btn.classList.add('tw-user-bound');
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          openModal('login', btn);
        });
      });
      refreshTriggerUI();
      return;
    }
    // Fallback nếu trang không có icon hình người trên header
    if ($('.tw-auth-trigger')) return;
    const header = $('header') || $('.site-header') || $('nav');
    if (!header) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'tw-auth-trigger';
    btn.addEventListener('click', () => openModal('login', btn));
    const target = header.querySelector('.header-actions, .flex.items-center.gap-2, .flex.items-center.gap-3') || header;
    target.appendChild(btn);
    refreshTriggerUI();
  }

  window.ThanhWindAuth = { open: openModal, close: closeModal, refresh: refreshTriggerUI };

  function init() {
    buildModal();
    bindHeaderUserIcons();
    if (window.ThanhWindSupabase?.onAuthStateChange) {
      window.ThanhWindSupabase.onAuthStateChange(() => refreshTriggerUI());
    }
    // Chờ header render xong nếu app.js dựng nút động
    setTimeout(bindHeaderUserIcons, 300);
    setTimeout(bindHeaderUserIcons, 1200);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();