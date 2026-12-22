(() => {
  'use strict';

  const DEFAULT_REF = "iwzobythpyrpamrvvgle";
  const EXTRA_SB_KEYS = [];
  const MODAL_KEY = 'webtt_sb_session_v1';
  const MIGRATED_KEY = 'webtt_sb_migrated_v1';

  function getCfg() {
    const url = String(window.WEBTT_SUPABASE_URL || (DEFAULT_REF ? 'https://' + DEFAULT_REF + '.supabase.co' : '')).replace(/\/+$/, '');
    const key = String(window.WEBTT_SUPABASE_ANON_KEY || '');
    const m = url.match(/^https:\/\/([a-z0-9-]+)\.supabase\.co$/i);
    const ref = m ? m[1] : DEFAULT_REF;
    return { url, key, ref, ready: Boolean(url && key) };
  }

  function getSbKeys() {
    const { ref } = getCfg();
    const list = [];
    for (const k of EXTRA_SB_KEYS) if (k && !list.includes(k)) list.push(k);
    if (ref) {
      const def = 'sb-' + ref + '-auth-token';
      if (!list.includes(def)) list.push(def);
    }
    return list;
  }

  function safeParse(str) {
    try { return JSON.parse(str || 'null'); } catch { return null; }
  }

  function decodeJwtPayload(jwt) {
    try {
      const parts = String(jwt || '').split('.');
      if (parts.length < 2) return null;
      const b64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
      const pad = b64 + '='.repeat((4 - (b64.length % 4)) % 4);
      return JSON.parse(atob(pad));
    } catch { return null; }
  }

  function findLiveClient() {
    if (window.__webttCapturedSbClient?.auth) return window.__webttCapturedSbClient;
    const known = [
      window.supabaseClient, window.sbClient, window.sb, window.TT_SB,
      window.WEBTT_SB, window.WebTTSupabase?.client, window.ThanhWindSupabase?.client
    ];
    for (const c of known) {
      if (c && c.auth && typeof c.auth.setSession === 'function') return c;
    }
    for (const k of Object.keys(window)) {
      if (k === 'window' || k === 'self' || k === 'top' || k === 'parent' || k === 'frames') continue;
      try {
        const v = window[k];
        if (v && typeof v === 'object' && v.auth && typeof v.auth.setSession === 'function' && typeof v.auth.getSession === 'function') {
          return v;
        }
      } catch {}
    }
    return null;
  }

  function buildSbSession(modalSess, rawData) {
    const accessToken = rawData?.access_token || rawData?.session?.access_token || modalSess?.token || '';
    if (!accessToken) return null;
    const refreshToken = rawData?.refresh_token || rawData?.session?.refresh_token || modalSess?.refreshToken || '';
    const payload = decodeJwtPayload(accessToken) || {};
    const expiresAt = Number(rawData?.expires_at || rawData?.session?.expires_at || payload.exp || Math.floor(Date.now() / 1000) + 3600);
    const expiresIn = Number(rawData?.expires_in || rawData?.session?.expires_in || Math.max(60, expiresAt - Math.floor(Date.now() / 1000)));
    const rawUser = rawData?.user || rawData?.session?.user || null;
    const user = rawUser && rawUser.id ? rawUser : {
      id: modalSess?.userId || payload.sub || '',
      aud: payload.aud || 'authenticated',
      role: payload.role || 'authenticated',
      email: modalSess?.email || payload.email || '',
      app_metadata: payload.app_metadata || { provider: modalSess?.provider || 'email' },
      user_metadata: payload.user_metadata || {}
    };
    return {
      access_token: accessToken,
      token_type: rawData?.token_type || rawData?.session?.token_type || 'bearer',
      expires_in: expiresIn,
      expires_at: expiresAt,
      refresh_token: refreshToken,
      user
    };
  }

  function readBestSbSession() {
    for (const k of getSbKeys()) {
      const obj = safeParse(localStorage.getItem(k));
      if (!obj) continue;
      if (obj.access_token && obj.user?.id) return { key: k, session: obj };
      if (obj.currentSession?.access_token) return { key: k, session: obj.currentSession };
    }
    return null;
  }

  function writeSbKeys(sbSess) {
    if (!sbSess?.access_token) return;
    const json = JSON.stringify(sbSess);
    for (const k of getSbKeys()) {
      try { localStorage.setItem(k, json); } catch {}
    }
    try { localStorage.setItem(MIGRATED_KEY, '1'); } catch {}
  }

  async function backfillFullUserIfNeeded(sbSess) {
    const cfg = getCfg();
    if (!cfg.ready || !sbSess?.access_token) return;
    if (sbSess.user?.created_at || sbSess.user?.email_confirmed_at) return;
    try {
      const res = await fetch(cfg.url + '/auth/v1/user', {
        headers: { apikey: cfg.key, Authorization: 'Bearer ' + sbSess.access_token }
      });
      if (!res.ok) return;
      const user = await res.json();
      if (!user?.id) return;
      writeSbKeys({ ...sbSess, user });
      const cur = safeParse(localStorage.getItem(MODAL_KEY));
      if (cur?.token === sbSess.access_token) {
        const next = {
          ...cur,
          userId: user.id,
          email: user.email || cur.email,
          provider: user.app_metadata?.provider || cur.provider
        };
        try { localStorage.setItem(MODAL_KEY, JSON.stringify(next)); } catch {}
        window.dispatchEvent(new CustomEvent('webtt:auth-changed', { detail: next }));
      }
    } catch {}
  }

  function syncFromSbObjToModal(sbSess, opts = {}) {
    if (!sbSess?.access_token || !sbSess?.user?.id) return null;
    const prev = safeParse(localStorage.getItem(MODAL_KEY));
    const sameUser = prev && prev.userId === sbSess.user.id;
    const metaTs = Date.parse(sbSess.user.user_metadata?.password_updated_at || '');
    const pwTs = (sameUser && prev.passwordUpdatedAt) ? prev.passwordUpdatedAt : (Number.isFinite(metaTs) ? metaTs : Date.now());
    const next = {
      token: sbSess.access_token,
      refreshToken: sbSess.refresh_token || (sameUser ? prev.refreshToken : '') || '',
      userId: sbSess.user.id,
      email: sbSess.user.email || (sameUser ? prev.email : '') || '',
      role: (sameUser && prev.role) ? prev.role : 'client',
      provider: sbSess.user.app_metadata?.provider || (sameUser ? prev.provider : 'email'),
      passwordUpdatedAt: pwTs,
      loginAt: (sameUser && prev.loginAt) ? prev.loginAt : Date.now()
    };
    const changed = !prev || prev.token !== next.token || prev.userId !== next.userId || prev.email !== next.email;
    if (changed) {
      try { localStorage.setItem(MODAL_KEY, JSON.stringify(next)); } catch {}
      try { localStorage.setItem(MIGRATED_KEY, '1'); } catch {}
      if (!opts.silent) window.dispatchEvent(new CustomEvent('webtt:auth-changed', { detail: next }));
    }
    return next;
  }

  function writeFromModal(modalSess, rawData) {
    if (!modalSess) { clearAll(); return; }
    const sbSess = buildSbSession(modalSess, rawData);
    if (!sbSess) return;
    writeSbKeys(sbSess);
    backfillFullUserIfNeeded(sbSess);
    const client = findLiveClient();
    if (client && sbSess.refresh_token) {
      client.auth.setSession({
        access_token: sbSess.access_token,
        refresh_token: sbSess.refresh_token
      }).catch(() => {});
    }
  }

  function clearAll() {
    try { localStorage.removeItem(MODAL_KEY); } catch {}
    try { localStorage.removeItem(MIGRATED_KEY); } catch {}
    for (const k of getSbKeys()) {
      try { localStorage.removeItem(k); } catch {}
    }
    const client = findLiveClient();
    if (client && typeof client.auth.signOut === 'function') {
      client.auth.signOut({ scope: 'local' }).catch(() => {});
    }
  }

  function reconcileOnBoot() {
    const sbHit = readBestSbSession();
    const modalSess = safeParse(localStorage.getItem(MODAL_KEY));
    const migrated = localStorage.getItem(MIGRATED_KEY) === '1';

    if (sbHit?.session) {
      syncFromSbObjToModal(sbHit.session, { silent: true });
      return;
    }
    if (modalSess?.token && !migrated) {
      const sbSess = buildSbSession(modalSess, null);
      if (sbSess) {
        writeSbKeys(sbSess);
        backfillFullUserIfNeeded(sbSess);
      }
      return;
    }
    if (modalSess?.token && migrated) {
      try { localStorage.removeItem(MODAL_KEY); } catch {}
      try { localStorage.removeItem(MIGRATED_KEY); } catch {}
    }
  }

  function hookClientAuthEvents(client) {
    if (!client || client.__webttAuthSynced || !client.auth?.onAuthStateChange) return;
    client.__webttAuthSynced = true;
    window.__webttCapturedSbClient = client;
    client.auth.onAuthStateChange((event, session) => {
      if (event === 'SIGNED_OUT') {
        try { localStorage.removeItem(MODAL_KEY); } catch {}
        try { localStorage.removeItem(MIGRATED_KEY); } catch {}
        window.dispatchEvent(new CustomEvent('webtt:auth-changed', { detail: null }));
      } else if ((event === 'SIGNED_IN' || event === 'TOKEN_REFRESHED' || event === 'USER_UPDATED') && session?.access_token) {
        syncFromSbObjToModal(session);
      }
    });
  }

  function patchSupabaseCreateClient() {
    const wrapNs = (ns) => {
      if (!ns || typeof ns.createClient !== 'function' || ns.createClient.__webttWrapped) return;
      const orig = ns.createClient.bind(ns);
      const wrapped = function (...args) {
        const client = orig(...args);
        hookClientAuthEvents(client);
        return client;
      };
      wrapped.__webttWrapped = true;
      ns.createClient = wrapped;
    };
    if (window.supabase) wrapNs(window.supabase);
    let n = 0;
    const t = setInterval(() => {
      n++;
      if (window.supabase) wrapNs(window.supabase);
      const live = findLiveClient();
      if (live) hookClientAuthEvents(live);
      if (n >= 40) clearInterval(t);
    }, 100);
  }

  window.addEventListener('storage', (e) => {
    const sbKeys = getSbKeys();
    if (sbKeys.includes(e.key)) {
      if (!e.newValue) {
        try { localStorage.removeItem(MODAL_KEY); } catch {}
        try { localStorage.removeItem(MIGRATED_KEY); } catch {}
        window.dispatchEvent(new CustomEvent('webtt:auth-changed', { detail: null }));
      } else {
        const obj = safeParse(e.newValue);
        if (obj?.access_token) syncFromSbObjToModal(obj);
      }
    } else if (e.key === MODAL_KEY && !e.newValue) {
      for (const k of sbKeys) { try { localStorage.removeItem(k); } catch {} }
      const client = findLiveClient();
      if (client?.auth?.signOut) client.auth.signOut({ scope: 'local' }).catch(() => {});
    }
  });

  reconcileOnBoot();
  patchSupabaseCreateClient();

  window.WebTTAuthSync = {
    getSbKeys,
    writeFromModal,
    clearAll,
    reconcileOnBoot,
    syncFromSbObjToModal,
    findLiveClient,
    hookClientAuthEvents
  };
})();
