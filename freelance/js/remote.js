// Shared mode: looks like the local store to the screens, but every change is made by the server.
import { createStore } from './store.js';
const NAMES = ['saveProfile', 'addPortfolio', 'removePortfolio', 'addQual', 'removeQual', 'requestIdCheck', 'saveProject', 'closeProject', 'invite', 'placeBid', 'withdrawBid', 'markBid', 'openChatForBid', 'openChat', 'replyToPost', 'askTrial', 'cancelTrial', 'sendMessage', 'sendOffer', 'answerOffer', 'withdrawOffer', 'addMilestone', 'removeMilestone', 'fund', 'submitWork', 'askChanges', 'approve', 'refundByExpert', 'openDispute', 'closeContract', 'review', 'requestPayout', 'report'];
const ADMIN = ['expert', 'review', 'qual', 'idCheck', 'settle', 'payout', 'project', 'suspend', 'reportDone', 'category', 'settings', 'newCode', 'resetPassword'];
const SAVED = 'lancelon_session';

export function createRemote({ url, key, local, changed }) {
  let skew = 0, version = 0, meId = '', joinCode = '', renewing = null, latest = 0, sent = 0;
  const mem = new Map(), base = createStore({ storage: { getItem: k => mem.get(k) ?? null, setItem: (k, v) => mem.set(k, v), removeItem: k => mem.delete(k) }, key: 's', clock: () => Date.now() + skew });
  const read = () => { try { return JSON.parse(local.getItem(SAVED)); } catch { return null; } };
  const keep = d => local.setItem(SAVED, JSON.stringify({ access: d.access_token, refresh: d.refresh_token, until: Date.now() + (d.expires_in - 60) * 1000 }));
  const drop = () => { local.removeItem(SAVED); meId = ''; joinCode = ''; };
  async function web(path, opt = {}) { try { return await fetch(url + path, { ...opt, headers: { apikey: key, 'Content-Type': 'application/json', ...opt.headers } }); } catch { throw new Error('No connection. Check your internet and try again.'); } }
  async function token() {
    const s = read(); if (!s) return null; if (Date.now() < s.until) return s.access;
    return renewing ||= (async () => {
      try {
        const r = await web('/auth/v1/token?grant_type=refresh_token', { method: 'POST', body: JSON.stringify({ refresh_token: s.refresh }) });
        if (r.ok) { const d = await r.json(); keep(d); return d.access_token; }
        const other = read(); if (other && other.refresh !== s.refresh) return other.access; // another tab renewed it first
        if (r.status >= 400 && r.status < 500 && r.status !== 429) { drop(); return null; }
        throw new Error('The server is busy. Try again in a moment.');
      } finally { renewing = null; }
    })();
  }
  // The server code runs in Mumbai, next to the database. Anywhere else would be several times slower.
  async function rpc(action, args = []) {
    const t = await token(), my = ++sent, r = await web('/functions/v1/api?forceFunctionRegion=ap-south-1', { method: 'POST', headers: t ? { Authorization: 'Bearer ' + t } : {}, body: JSON.stringify({ action, args }) });
    const d = await r.json().catch(() => ({}));
    if (r.status === 401 && t) { drop(); await rpc('view'); throw new Error('Your login has ended. Log in again.'); }
    if (!r.ok) throw new Error(d.error || 'Something went wrong. Try again.');
    if (d.view && (d.version > version || (d.version === version && my > latest) || d.me !== meId)) { latest = my; skew = d.now - Date.now(); version = d.version; meId = d.me; joinCode = d.joinCode || ''; mem.set('s', JSON.stringify(d.view)); base.load(); }
    return d;
  }
  const db = Object.create(base), one = n => async (me, ...args) => (await rpc(n, args)).result;
  for (const n of NAMES) db[n] = one(n);
  db.admin = { ...base.admin }; for (const n of ADMIN) db.admin[n] = one('admin.' + n);
  Object.assign(db, {
    refresh() {}, me: () => meId, code: () => joinCode, stats: id => base.state.users.find(u => u.id === id)?.stats || base.stats(id), jobsDone: id => db.stats(id).jobs,
    async seeChat(me, tid) { if (base.unread(me, tid)) await rpc('seeChat', [tid]); }, async readNotes() { await rpc('readNotes'); },
    async start() { try { await rpc('view'); } catch (e) { if (!/suspended|login has ended/.test(e.message)) throw e; drop(); await rpc('view'); return e.message; } if (read() && !meId) drop(); },
    async login(email, password) {
      const r = await web('/auth/v1/token?grant_type=password', { method: 'POST', body: JSON.stringify({ email: email.trim().toLowerCase(), password }) });
      if (r.status === 429) throw new Error('Too many tries. Wait a few minutes, then try again.'); if (!r.ok) throw new Error('The email or password is not correct.');
      keep(await r.json()); try { await rpc('view'); } catch (e) { drop(); throw e; } if (!meId) { drop(); throw new Error('This login has no profile. Create an account.'); }
    },
    async join(f) { await rpc('join', [f]); await db.login(f.email, f.password); }, async setup(f) { await rpc('setup', [f]); await db.login(f.email, f.password); },
    async logout() { const t = read()?.access; drop(); if (t) web('/auth/v1/logout?scope=local', { method: 'POST', headers: { Authorization: 'Bearer ' + t } }).catch(() => {}); await rpc('view'); },
    async password(password) { if (password.length < 8) throw new Error('Use at least 8 characters for the password.'); const r = await web('/auth/v1/user', { method: 'PUT', headers: { Authorization: 'Bearer ' + await token() }, body: JSON.stringify({ password }) }); if (!r.ok) throw new Error((await r.json().catch(() => ({}))).msg || 'The password was not changed. Try again.'); },
    async upload(list) {
      const fs = [...list].filter(f => f && f.size); if (fs.length > 5) throw new Error('Attach up to 5 files at a time.'); const big = fs.find(f => f.size > 5242880); if (big) throw new Error(`"${big.name}" is larger than 5 MB.`);
      const out = []; for (const f of fs) { const t = await token(), uid = JSON.parse(atob(t.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))).sub, id = uid + '/' + crypto.randomUUID(); const r = await web('/storage/v1/object/files/' + id, { method: 'POST', headers: { Authorization: 'Bearer ' + t, 'Content-Type': f.type || 'application/octet-stream' }, body: f }); if (!r.ok) throw new Error(`"${f.name}" could not be uploaded. Try again.`); out.push({ id, name: f.name, size: f.size, type: f.type }); }
      return out;
    },
    async open(id, name) { const { result } = await rpc('file', [id, name]), a = document.createElement('a'); a.href = result; a.download = name; a.rel = 'noopener'; a.click(); },
    // A tiny request every few seconds; the full data is fetched only when something changed.
    async poll() { if (!meId || document.visibilityState !== 'visible') return; const t = await token(); if (!t) { await rpc('view'); return changed(); } const r = await web('/rest/v1/pulse?select=v', { headers: { Authorization: 'Bearer ' + t } }); if (!r.ok) return; const [p] = await r.json(); if (p && p.v > version) { const was = version; await rpc('view'); if (version !== was) changed(); } },
  });
  return db;
}
