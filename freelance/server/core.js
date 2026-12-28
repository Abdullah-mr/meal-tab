// The server: checks who is asking, runs the same rules as js/store.js on the shared data, saves, and
// returns that person's own view. It has no Supabase-specific code, so it can be tested anywhere.
import { createStore, AppError } from './store.js';
import { viewFor } from './view.js';

const LISTS = ['users', 'projects', 'bids', 'threads', 'messages', 'contracts', 'ledger', 'payouts', 'reviews', 'reports', 'notes', 'categories'];
const ACTIONS = ['saveProfile', 'addPortfolio', 'removePortfolio', 'addQual', 'removeQual', 'requestIdCheck', 'saveProject', 'closeProject', 'invite', 'placeBid', 'withdrawBid', 'markBid', 'openChatForBid', 'openChat', 'replyToPost', 'askTrial', 'cancelTrial', 'sendMessage', 'seeChat', 'sendOffer', 'answerOffer', 'withdrawOffer', 'addMilestone', 'removeMilestone', 'fund', 'submitWork', 'askChanges', 'approve', 'refundByExpert', 'openDispute', 'closeContract', 'review', 'requestPayout', 'readNotes', 'report'];
const ADMIN = ['expert', 'review', 'qual', 'idCheck', 'settle', 'payout', 'project', 'suspend', 'reportDone', 'category', 'settings'];
const ATTACH = { sendMessage: a => a[2], submitWork: a => a[3], addPortfolio: a => a[0]?.files, addQual: a => a[0]?.files, saveProfile: a => a[0]?.qfiles, saveProject: a => a[0]?.files };
const fail = m => { throw new AppError(m); };
const sha = async t => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)))].map(b => b.toString(16).padStart(2, '0')).join('');
const random = n => { const abc = 'abcdefghjkmnpqrstuvwxyz23456789'; return [...crypto.getRandomValues(new Uint32Array(n))].map(x => abc[x % abc.length]).join(''); };

// Open joining has no email check yet, so a burst of new accounts is stopped here.
const HOUR = 3600000, JOINS = [[HOUR, 30], [24 * HOUR, 200]];

export function makeCore({ tx, auth, clock = Date.now }) {
  async function run(write, fn) {
    return tx(async q => {
      const [meta] = await q(`select seq::text, version::text, settings, join_code, setup_hash from app.meta where id = 1 ${write ? 'for update' : ''}`);
      const rows = await q('select kind, id, data from app.docs order by n');
      const state = { v: 1, seq: Number(meta.seq), offset: 0, settings: meta.settings }; for (const l of LISTS) state[l] = [];
      const was = new Map(); for (const r of rows) { state[r.kind].push(r.data); was.set(r.kind + '/' + r.id, JSON.stringify(r.data)); }
      const settings = JSON.stringify(meta.settings), m = new Map([['s', JSON.stringify(state)]]);
      const st = createStore({ storage: { getItem: k => m.get(k) ?? null, setItem: (k, v) => m.set(k, v), removeItem: k => m.delete(k) }, key: 's', clock });
      const out = await fn(st, meta, q); if (!write) return { out, version: Number(meta.version) };
      const save = [], now = st.state;
      for (const l of LISTS) for (const d of now[l]) if (was.get(l + '/' + d.id) !== JSON.stringify(d)) save.push({ kind: l, id: d.id, data: d });
      let version = Number(meta.version);
      if (save.length || JSON.stringify(now.settings) !== settings) {
        version++;
        if (save.length) await q(`insert into app.docs (kind, id, data) select x->>'kind', x->>'id', x->'data' from jsonb_array_elements(($1::text)::jsonb) with ordinality t(x, o) order by o on conflict (kind, id) do update set data = excluded.data`, [JSON.stringify(save)]);
        await q('update app.meta set seq = ($1::text)::bigint, version = ($2::text)::bigint, settings = ($3::text)::jsonb where id = 1', [String(now.seq), String(version), JSON.stringify(now.settings)]);
        await q('update public.pulse set v = ($1::text)::bigint where id = 1', [String(version)]);
      }
      return { out, version };
    });
  }
  const who = (st, uid) => { if (!uid) return null; const u = st.state.users.find(x => x.auth === uid); if (u?.suspended) fail('This account is suspended. Contact support.'); return u || null; };
  const pack = (st, meta, u) => ({ me: u?.id || '', now: clock(), view: viewFor(st, u?.id), ...(u?.role === 'admin' ? { joinCode: meta.join_code } : {}) });

  async function view(uid) {
    let due = false;
    const r = await run(false, (st, meta) => { const before = JSON.stringify(st.state); st.refresh(); due = JSON.stringify(st.state) !== before; return pack(st, meta, who(st, uid)); });
    if (!due) return { ...r.out, version: r.version };
    const w = await run(true, (st, meta) => { st.refresh(); return pack(st, meta, who(st, uid)); }); return { ...w.out, version: w.version };
  }
  async function newLogin(f, make) {
    const email = String(f.email || '').trim().toLowerCase(), pw = String(f.password || '');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200) fail('Enter a valid email address.');
    if (pw.length < 8) fail('Use at least 8 characters for the password.'); if (pw.length > 72) fail('Use 72 characters or fewer for the password.');
    const id = await auth.create(email, pw); if (!id) fail('This email already has an account. Log in instead.');
    try { await run(true, (st, meta, q) => make(st, meta, q, { id, email })); } catch (e) { await auth.remove(id); throw e; }
    return { ok: true };
  }

  return async function handle(body, token) {
    const { action, args = [] } = body || {}; if (typeof action !== 'string' || !Array.isArray(args)) fail('That request is not valid.');
    const uid = token ? await auth.user(token) : null; if (token && !uid) return { status: 401, error: 'Log in again.' };
    if (action === 'view') return view(uid);
    if (action === 'join') {
      const f = args[0] || {}, code = String(f.code || '').trim().toLowerCase();
      const check = (st, meta) => { if (st.state.settings.openJoin) { if (JOINS.some(([span, max]) => st.state.users.filter(u => clock() - u.at < span).length >= max)) fail('Many people are joining right now. Please try again in an hour.'); return; } if (code !== meta.join_code) fail('That invite code is not correct. Ask the person who invited you.'); };
      await run(false, check);
      return newLogin(f, (st, meta, q, login) => { check(st, meta); st.signup({ role: f.role, name: f.name, district: f.district, login }); });
    }
    if (action === 'setup') {
      const f = args[0] || {}, hash = await sha(String(f.key || '')), check = (st, meta) => { if (!meta.setup_hash || meta.setup_hash !== hash || st.state.users.some(u => u.role === 'admin')) fail('This setup link was already used or is not correct.'); };
      await run(false, check); const name = String(f.name || '').trim(); if (name.length < 2 || name.length > 60) fail('Enter your name.');
      return newLogin(f, async (st, meta, q, login) => { check(st, meta); st.raw.change((s, id) => { s.users.push({ id: id('u'), role: 'admin', name, phone: '', email: login.email, auth: login.id, district: 'Colombo', at: clock(), idCheck: 'verified' }); }); await q('update app.meta set setup_hash = null where id = 1'); });
    }
    if (!uid) return { status: 401, error: 'Log in first.' };
    if (action === 'file') {
      const id = String(args[0]), ok = await run(false, st => { const u = who(st, uid); return u && JSON.stringify(viewFor(st, u.id)).includes('"id":' + JSON.stringify(id)); });
      if (!ok.out || !/^[0-9a-f-]{36}\/[0-9a-f-]{36}$/.test(id)) fail('This file is not available.'); return { result: await auth.sign(id, String(args[1] || 'file').slice(0, 120)) };
    }
    if (action === 'admin.newCode' || action === 'admin.resetPassword') {
      let target = null; const temp = random(12);
      const r = await run(true, async (st, meta, q) => { const u = who(st, uid); if (u?.role !== 'admin') fail('Only an admin can do this.');
        if (action === 'admin.newCode') { meta.join_code = random(8); await q('update app.meta set join_code = $1 where id = 1', [meta.join_code]); return pack(st, meta, u); }
        target = st.state.users.find(x => x.id === args[0] && x.role !== 'admin'); if (!target) fail('That person was not found.'); return pack(st, meta, u); });
      if (target) await auth.setPassword(target.auth, temp); return { ...r.out, version: r.version, result: target ? temp : null };
    }
    const adm = action.startsWith('admin.') ? action.slice(6) : null;
    if (adm ? !ADMIN.includes(adm) : !ACTIONS.includes(action)) fail('That request is not valid.');
    const files = ATTACH[action]?.(args); if (files != null && (!Array.isArray(files) || files.some(f => !String(f?.id).startsWith(uid + '/')))) fail('Attach the file again.');
    const r = await run(true, (st, meta) => { const u = who(st, uid); if (!u) fail('This login has no profile. Join with an invite link.'); const result = (adm ? st.admin[adm] : st[action])(u.id, ...args); return { ...pack(st, meta, who(st, uid)), result }; });
    return { ...r.out, version: r.version };
  };
}
export { AppError };
