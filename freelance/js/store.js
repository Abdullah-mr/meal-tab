// All marketplace rules live here: who may do what, milestone states and the money ledger.
// The screens never change data directly. To move to a real server later, keep these
// function names and make each one call the server instead.
import { DEFAULT_SETTINGS, CATEGORIES, MODES, UNITS, LANGUAGES } from './config.js';

export const DAY = 86400000;
export class AppError extends Error {}
const need = (ok, msg) => { if (!ok) throw new AppError(msg); };
const text = (v, max, label, min = 1) => {
  const s = String(v ?? '').trim();
  need(s.length >= min, min > 1 ? `${label} needs at least ${min} characters.` : `${label} is missing.`);
  need(s.length <= max, `${label} is too long. Keep it under ${max} characters.`);
  return s;
};
const whole = (v, label, min = 1, max = 100000000) => {
  const n = Number(String(v ?? '').replace(/[,\s]/g, ''));
  need(Number.isInteger(n), `${label} must be a whole number.`);
  need(n >= min, `${label} must be at least ${min.toLocaleString('en-US')}.`);
  need(n <= max, `${label} is too large.`);
  return n;
};
const pct = (amount, p) => Math.round(amount * p / 100);

export function normalPhone(v) {
  let d = String(v ?? '').replace(/\D/g, '');
  if (d.startsWith('0094')) d = d.slice(4); else if (d.startsWith('94') && d.length === 11) d = d.slice(2);
  else if (d.startsWith('0')) d = d.slice(1);
  need(/^7\d{8}$/.test(d), 'Enter a Sri Lankan mobile number, for example 077 123 4567.');
  return '0' + d;
}

// Phone numbers, emails and chat links stay hidden until a milestone is funded.
const CONTACT = [
  /[\w.+-]+@[\w-]+(\.[\w-]+)+/gi,
  /(https?:\/\/)?(www\.)?(wa\.me|t\.me|api\.whatsapp\.com|chat\.whatsapp\.com|m\.me)\/\S*/gi,
  /(\+|00)\d[\d\s().-]{7,}\d/g,
  /\b(94|0)[\s.-]?\d{2}(?:[\s.-]?\d){7}\b/g,
];
export function hideContacts(s) {
  // Meeting links are needed for online lessons, and their numbers can look like phone numbers.
  const links = []; let out = s.replace(/https:\/\/(?:[\w-]+\.)*(?:zoom\.us|meet\.google\.com|teams\.microsoft\.com|teams\.live\.com)\/[^\s]*/gi, x => `\u0001${links.push(x) - 1}\u0002`);
  const before = out; for (const re of CONTACT) out = out.replace(re, '[contact hidden]');
  return { text: out.replace(/\u0001(\d+)\u0002/g, (_, i) => links[i]), hidden: out !== before };
}

const blank = () => ({
  v: 1, seq: 1, offset: 0, users: [], projects: [], bids: [], threads: [], messages: [],
  contracts: [], ledger: [], payouts: [], reviews: [], reports: [], notes: [],
  categories: structuredClone(CATEGORIES), settings: { ...DEFAULT_SETTINGS },
});

export function createStore({ storage, key, clock = Date.now, seed = null }) {
  let s = null;
  const subs = new Set();

  function read() {
    try { const raw = storage.getItem(key); if (raw) { const d = JSON.parse(raw); if (d && d.v === 1) return d; } } catch { /* damaged copy: start again */ }
    return null;
  }
  function write() {
    try { storage.setItem(key, JSON.stringify(s)); }
    catch { s = read() || s; throw new AppError('This browser has no space left to save. Free some space, then try again.'); }
  }
  function load() { s = read(); if (!s) { s = seed ? seed() : blank(); write(); } s.settings = { ...DEFAULT_SETTINGS, ...s.settings }; return s; }
  const now = () => clock() + s.offset;
  const id = p => p + (s.seq++).toString(36);
  const find = (list, x, what) => { const r = s[list].find(o => o.id === x); need(r, `${what} was not found.`); return r; };
  const user = x => find('users', x, 'That person');
  const actor = x => { const u = user(x); need(!u.suspended, 'This account is suspended. Contact support.'); return u; };
  const role = (x, r) => { const u = actor(x); need(u.role === r, `Only ${r === 'admin' ? 'an admin' : r === 'client' ? 'a client' : 'an expert'} can do this.`); return u; };
  const note = (to, msg, link) => s.notes.push({ id: id('n'), to, msg, link, at: now(), read: false });
  const noteAdmins = (msg, link) => s.users.filter(u => u.role === 'admin').forEach(u => note(u.id, msg, link));
  const sys = (threadId, msg) => s.messages.push({ id: id('g'), threadId, from: null, text: msg, files: [], at: now() });

  // Every change goes through here: read the newest copy, change it, save it, or leave it untouched on error.
  function change(fn) {
    load();
    const before = JSON.stringify(s);
    try { tick(); const out = fn(); write(); subs.forEach(f => f()); return out; }
    catch (e) { s = JSON.parse(before); throw e; }
  }

  // ---- money -------------------------------------------------------------
  // The ledger is only ever added to. Each entry's lines must add up to zero.
  function post(type, lines, ref) {
    lines = lines.filter(l => l[1] !== 0); if (!lines.length) return; // a free trial moves no money
    need(lines.every(l => Number.isInteger(l[1])) && lines.reduce((a, l) => a + l[1], 0) === 0, 'Money entry does not balance.');
    s.ledger.push({ id: id('t'), type, at: now(), lines, ...ref });
  }
  const balance = acc => s.ledger.reduce((a, t) => a + t.lines.reduce((b, l) => b + (l[0] === acc ? l[1] : 0), 0), 0);

  // expertPart is what the milestone pays before the expert fee; the rest returns to the client.
  function release(c, m, expertPart, type) {
    const heldFee = m.clientFee, held = m.amount + heldFee;
    const keepFee = expertPart === m.amount ? heldFee : Math.min(heldFee, pct(expertPart, c.fees.client));
    const expertFee = pct(expertPart, c.fees.expert);
    const back = held - expertPart - keepFee;
    post(type, [['hold', -held], ['user:' + c.expertId, expertPart - expertFee], ['platform', expertFee + keepFee], ['client:' + c.clientId, back]],
      { contractId: c.id, milestoneId: m.id });
    m.expertGot = expertPart - expertFee; m.expertFee = expertFee; m.refunded = back;
    m.status = expertPart > 0 || c.trial ? 'paid' : 'refunded'; m.closedAt = now();
    if (c.trial) { c.status = 'completed'; c.closedAt = now(); }
  }

  function tick() {
    const t = now(), days = s.settings.releaseDays;
    for (const c of s.contracts) for (const m of c.milestones) {
      if (m.status !== 'submitted') continue;
      const age = (t - m.submittedAt) / DAY;
      if (age >= days) {
        release(c, m, m.amount, 'release'); m.auto = true;
        if (c.trial) { sys(c.threadId, `The free trial was confirmed automatically after ${days} days.`); note(c.clientId, `How was your free trial with ${user(c.expertId).name}? Leave a rating`, `#/contract/${c.id}`); continue; }
        sys(c.threadId, `"${m.title}" was paid automatically because ${days} days passed without a reply.`);
        note(c.expertId, `"${m.title}" was paid automatically`, `#/contract/${c.id}`);
        note(c.clientId, `"${m.title}" was paid automatically after ${days} days`, `#/contract/${c.id}`);
      } else for (const d of [3, days - 1]) if (d < days && age >= d && !(m.reminded || []).includes(d)) {
        (m.reminded ||= []).push(d);
        note(c.clientId, c.trial ? 'Did your free trial take place? Please confirm it' : `Check "${m.title}". It is paid automatically ${days - d === 1 ? 'tomorrow' : `in ${days - d} days`}`, `#/contract/${c.id}`);
      }
    }
  }

  // ---- shared helpers ----------------------------------------------------
  function cleanMilestones(list) {
    need(Array.isArray(list) && list.length >= 1, 'Add at least one milestone.');
    need(list.length <= 20, 'Use 20 milestones or fewer.');
    return list.map((m, i) => ({
      title: hideContacts(text(m.title, 80, `Milestone ${i + 1} name`)).text,
      amount: whole(m.amount, `Milestone ${i + 1} amount`, 500, 10000000),
      days: whole(m.days, `Milestone ${i + 1} days`, 1, 365),
    }));
  }
  const total = ms => ms.reduce((a, m) => a + m.amount, 0);
  function thread(clientId, expertId, projectId) {
    let t = s.threads.find(x => x.clientId === clientId && x.expertId === expertId && x.projectId === (projectId || null));
    if (!t) { t = { id: id('h'), clientId, expertId, projectId: projectId || null, at: now(), seen: {} }; s.threads.push(t); }
    return t;
  }
  const paidStates = ['funded', 'submitted', 'disputed', 'paid', 'refunded'];
  const contactsOpen = t => s.contracts.some(c => c.threadId === t.id && !c.trial && c.milestones.some(m => paidStates.includes(m.status)));
  function contractFor(cid, me, side) {
    const c = find('contracts', cid, 'This contract'); actor(me);
    if (side === 'client') need(c.clientId === me, 'Only the client can do this.');
    else if (side === 'expert') need(c.expertId === me, 'Only the expert can do this.');
    else need(c.clientId === me || c.expertId === me, 'You are not part of this contract.');
    return c;
  }
  const active = c => need(c.status === 'active', 'This contract is not active.');
  const stone = (c, mid) => { const m = c.milestones.find(x => x.id === mid); need(m, 'This milestone was not found.'); return m; };
  // During the launch offer both fees are 0. Each contract keeps the fees it was made with.
  const today = () => new Date(now() + 5.5 * 3600000).toISOString().slice(0, 10);
  const fees = () => s.settings.feeFreeUntil && today() <= s.settings.feeFreeUntil ? { expert: 0, client: 0 } : { expert: s.settings.expertFee, client: s.settings.clientFee };

  // ---- reviews that count
  // A fake review needs a second account, so: a client's first review waits for the team, each client counts once per
  // person, trials count a third as much as paid work, and only the first three trial reviews count.
  const shown = uid => s.reviews.filter(x => x.to === uid && (x.state || 'live') === 'live');
  function counted(uid) {
    const by = new Map(); for (const x of shown(uid).sort((a, b) => a.at - b.at)) { const old = by.get(x.from); if (!old || old.trial || !x.trial) by.set(x.from, x); }
    let trials = 0; return [...by.values()].sort((a, b) => a.at - b.at).filter(x => !x.trial || ++trials <= 3).map(x => ({ ...x, weight: x.trial ? 1 / 3 : 1 }));
  }
  function doubts(u, to) {
    if (u.role !== 'client') return []; const why = [];
    if (!u.trusted) why.push('First review from this client'); if (now() - u.at < 2 * DAY) why.push('Account is less than 2 days old');
    if (s.reviews.filter(x => x.to === to && x.from !== u.id && now() - x.at < DAY).length >= 2) why.push('Several reviews for this person in one day');
    if (!s.projects.some(p => p.clientId === u.id) && !s.contracts.some(c => c.clientId === u.id && c.expertId !== to)) why.push('This client has only dealt with this one person');
    return why;
  }
  const mustCheck = (u, why) => u.role === 'client' && (!u.trusted || why.includes('Several reviews for this person in one day'));
  const cat = x => { need(s.categories.some(c => c.id === x), 'Choose a category.'); return x; };
  const teaches = x => !!s.categories.find(c => c.id === x)?.teach;
  const oneOf = (v, list, msg) => { need(list.includes(v), msg); return v; };
  const MODE = MODES.map(m => m[0]);
  // Lessons in person mean meeting a student, often a child, so the tutor's ID must be checked first.
  const safeTutor = (e, mode) => need(!mode || mode === 'online' || e.idCheck === 'verified', `${e.name} needs an ID check before lessons in person. Choose online lessons, or ask them to do the ID check.`);
  const skills = v => [...new Set((Array.isArray(v) ? v : v ? [v] : []).map(x => String(x).trim()).filter(Boolean))].slice(0, 10);
  function addQual(u, f) {
    u.quals ||= []; need(u.quals.length < 10, 'You can add up to 10 qualifications.'); const y = String(f.year || '').trim();
    const q = { id: id('q'), title: hideContacts(text(f.title, 100, 'Qualification', 3)).text, place: hideContacts(text(f.place, 100, 'School, university or company', 2)).text, year: y ? whole(y, 'Year', 1950, new Date(now()).getFullYear() + 6) : null, files: files(f.files) };
    q.state = q.files.length ? 'pending' : 'none'; u.quals.push(q); if (q.files.length && u.status === 'approved') noteAdmins(`${u.name} added a certificate to check`, '#/admin/experts');
  }
  // Everything a client uses to judge someone, in one place. The score decides the order of bids and search results.
  function stats(uid) {
    const u = s.users.find(x => x.id === uid), r = counted(uid), w = r.reduce((a, x) => a + x.weight, 0), sum = r.reduce((a, x) => a + x.stars * x.weight, 0), ms = s.contracts.filter(c => c.expertId === uid && !c.trial).flatMap(c => c.milestones);
    const paid = ms.filter(m => m.status === 'paid' && !(m.dispute && m.refunded > 0)).length, bad = ms.filter(m => m.status === 'refunded' || (m.status === 'paid' && m.dispute && m.refunded > 0)).length, closed = paid + bad;
    const mine = s.contracts.filter(c => c.status === 'completed' && (c.expertId === uid || c.clientId === uid)), jobs = mine.filter(c => !c.trial).length, trials = mine.length - jobs, n = r.length, real = r.filter(x => !x.trial).length, avg = n ? sum / w : 0, success = closed ? paid / closed : null, qual = !!u?.quals?.some(q => q.state === 'checked'), idOk = u?.idCheck === 'verified';
    // Few ratings count a little, many count fully, so one lucky 5 stars does not beat twenty good ones. New people start in the middle.
    const fair = (sum + 3 * 4.2) / (w + 3), score = Math.round((Math.max(0, fair - 3) / 2) * 50 + Math.min(jobs, 10) / 10 * 15 + (success ?? .7) * 15 + (idOk ? 10 : 0) + (qual ? 10 : 0));
    const level = real >= 3 && avg >= 4.7 && idOk && (success ?? 0) >= .9 ? 'top' : (real || n >= 3) && avg >= 4.5 && (success ?? 1) >= .9 ? 'rising' : n ? '' : 'new';
    return { n, avg, jobs, trials, success, closed, level, score };
  }
  // Best match for one post: the person's score plus how well they fit it.
  function match(u, p, st, bid) {
    const same = p.skills.filter(x => u.skills.includes(x)).length;
    return st.score + ((u.cats || [u.category]).includes(p.category) ? 12 : 0) + (p.skills.length ? same / p.skills.length * 12 : 0) + (p.teach && p.teach.mode !== 'online' && u.idCheck !== 'verified' ? -30 : 0) + (p.teach && !u.languages.includes(p.teach.medium) ? -15 : 0) + (bid && (p.teach ? Math.max(...bid.milestones.map(m => m.amount)) : bid.amount) <= p.max ? 6 : 0);
  }
  const files = v => (v || []).slice(0, 5).map(f => ({ id: String(f.id), name: String(f.name).slice(0, 120), size: Number(f.size) || 0, type: String(f.type || '') }));

  const api = {
    // ---- people
    signup({ role: r, name, phone, district, login = null }) {
      return change(() => {
        need(['client', 'expert'].includes(r), 'Choose whether you want to hire or work.');
        const p = login ? '' : normalPhone(phone); // shared mode logs in by email, so no number is collected
        need(login || !s.users.some(u => u.phone === p), 'This number already has an account. Log in instead.');
        const u = { id: id('u'), role: r, name: text(name, 60, 'Your name', 2), phone: p, district: text(district, 40, 'District'), at: now(), idCheck: 'none', ...(login ? { auth: login.id, email: login.email } : {}) };
        if (r === 'expert') Object.assign(u, { status: 'draft', title: '', category: '', skills: [], bio: '', languages: [], rate: 0, portfolio: [], available: true });
        s.users.push(u); return u.id;
      });
    },
    userByPhone(phone) { load(); const p = normalPhone(phone); const u = s.users.find(x => x.phone === p); need(u, 'No account uses this number. Create one first.'); need(!u.suspended, 'This account is suspended. Contact support.'); return u.id; },
    saveProfile(me, f) {
      return change(() => {
        const u = actor(me);
        u.name = text(f.name, 60, 'Your name', 2); u.district = text(f.district, 40, 'District');
        if (f.photo) { need(typeof f.photo === 'string' && f.photo.length <= 24000 && /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(f.photo), 'That photo could not be used. Try another one.'); u.photo = f.photo; }
        if (u.role === 'client') u.about = hideContacts(String(f.about || '').trim().slice(0, 500)).text;
        if (u.role === 'expert') {
          u.title = hideContacts(text(f.title, 80, 'Professional title', 5)).text; u.category = cat(f.category); u.cats = [...new Set([f.category, f.cat2, f.cat3].filter(Boolean).map(cat))];
          u.skills = skills(f.skills); need(u.skills.length, 'Choose at least one skill.');
          u.bio = hideContacts(text(f.bio, 1500, 'About you', 40)).text; u.languages = skills(f.languages);
          need(u.languages.length, 'Choose at least one language.');
          u.rate = whole(f.rate, 'Starting price', 100, 10000000); u.unit = oneOf(f.unit || 'job', UNITS.map(x => x[0]), 'Choose what the price is for.');
          const teach = u.cats.some(teaches); u.modes = teach ? skills(f.modes).filter(m => MODE.includes(m)) : []; need(!teach || u.modes.length, 'Choose how you give lessons.');
          u.area = teach ? hideContacts(String(f.area || '').trim().slice(0, 100)).text : ''; u.available = !!f.available; u.trial = !!f.trial;
          u.years = f.years === undefined || f.years === '' ? u.years || 0 : whole(f.years, 'Years of experience', 0, 60);
          if (String(f.qtitle || '').trim()) addQual(u, { title: f.qtitle, place: f.qplace, year: f.qyear, files: f.qfiles });
          need(!teach || u.quals?.length, 'Add your main qualification or experience. Students look for this first.');
          if (u.status === 'draft' || u.status === 'rejected') { u.status = 'pending'; u.rejectNote = ''; noteAdmins(`${u.name} is waiting for approval`, '#/admin/experts'); }
        }
      });
    },
    addPortfolio(me, { title, about, files: fl }) {
      change(() => { const u = role(me, 'expert'); need(u.portfolio.length < 12, 'You can show up to 12 pieces of work.');
        u.portfolio.push({ id: id('w'), title: hideContacts(text(title, 80, 'Work title', 3)).text, about: hideContacts(text(about, 400, 'What you did', 10)).text, files: files(fl) }); });
    },
    removePortfolio(me, wid) { change(() => { const u = role(me, 'expert'); u.portfolio = u.portfolio.filter(w => w.id !== wid); }); },
    addQual(me, f) { change(() => addQual(role(me, 'expert'), f)); },
    removeQual(me, qid) { change(() => { const u = role(me, 'expert'); need(u.status === 'draft' || !u.cats?.some(teaches) || (u.quals || []).length > 1, 'Keep at least one qualification on your profile.'); u.quals = (u.quals || []).filter(q => q.id !== qid); }); },
    requestIdCheck(me) { change(() => { const u = role(me, 'expert'); need(['none', 'rejected'].includes(u.idCheck), 'Your ID check is already with the team.'); u.idCheck = 'pending'; noteAdmins(`${u.name} asked for an ID check`, '#/admin/experts'); }); },

    // ---- projects
    saveProject(me, f, pid) {
      return change(() => {
        const u = role(me, 'client');
        const d = {
          title: hideContacts(text(f.title, 100, 'Project title', 10)).text, category: cat(f.category),
          about: hideContacts(text(f.about, 4000, 'Description', 40)).text, skills: skills(f.skills),
          min: whole(f.min, 'Lowest budget', 500), max: whole(f.max, 'Highest budget', 500), teach: null,
        };
        if (teaches(d.category)) {
          const months = whole(f.months, 'Number of months', 1, 12), mode = oneOf(f.mode, MODE, 'Choose online or in person.');
          d.teach = { mode, medium: oneOf(f.medium, LANGUAGES, 'Choose the medium.'), perWeek: whole(f.perWeek, 'Lessons a week', 1, 14), months, area: mode === 'online' ? '' : hideContacts(text(f.area, 100, 'Town or area', 2)).text }; d.days = months * 30;
        } else d.days = whole(f.days, 'Days to finish', 1, 365);
        need(d.max >= d.min, 'The highest budget must not be below the lowest.');
        if (pid) {
          const p = find('projects', pid, 'This project'); need(p.clientId === me, 'Only the owner can edit this.');
          need(['open', 'review'].includes(p.status), 'This project can no longer be edited.');
          Object.assign(p, d, { editedAt: now() }); if (f.files?.length) p.files = files([...p.files, ...f.files]);
          return p.id;
        }
        const p = { id: id('p'), clientId: me, ...d, files: files(f.files), status: s.settings.reviewProjects ? 'review' : 'open', at: now(), invited: [] };
        s.projects.push(p);
        if (p.status === 'review') noteAdmins(`New project to check: ${p.title}`, '#/admin/projects');
        else announce(p);
        return p.id;
      });
    },
    closeProject(me, pid) {
      change(() => { const p = find('projects', pid, 'This project'); need(p.clientId === me, 'Only the owner can close this.');
        need(['open', 'review'].includes(p.status), 'This project is already closed.');
        need(!s.contracts.some(c => c.projectId === pid && c.status === 'offered'), 'Withdraw your open offer first.');
        p.status = 'closed'; endBids(p); });
    },
    invite(me, pid, eid) {
      change(() => { const p = find('projects', pid, 'This project'); role(me, 'client'); need(p.clientId === me && p.status === 'open', 'Choose one of your open projects.');
        const e = user(eid); need(e.role === 'expert' && e.status === 'approved', 'This expert is not available.');
        need(!p.invited.includes(eid), `${e.name} is already invited.`); p.invited.push(eid);
        note(eid, `${user(me).name} invited you to bid on "${p.title}"`, `#/project/${pid}`); });
    },

    // ---- bids
    bidsLeft(me) { const d = new Date(now()); const start = new Date(d.getFullYear(), d.getMonth(), 1).getTime(); return Math.max(0, s.settings.bidsPerMonth - s.bids.filter(b => b.expertId === me && b.at >= start).length); },
    placeBid(me, pid, f) {
      return change(() => {
        const u = role(me, 'expert'); need(u.status === 'approved', 'Your profile must be approved before you can bid.');
        const p = find('projects', pid, 'This project'); need(p.status === 'open', 'This project is not taking bids.');
        need(!s.bids.some(b => b.projectId === pid && b.expertId === me && b.status !== 'withdrawn'), 'You already have a bid on this project.');
        need(api.bidsLeft(me) > 0, `You have used all ${s.settings.bidsPerMonth} bids for this month.`);
        const milestones = cleanMilestones(f.milestones);
        const b = { id: id('b'), projectId: pid, expertId: me, cover: hideContacts(text(f.cover, 2000, 'Your message', 30)).text, milestones, amount: total(milestones), days: milestones.reduce((a, m) => a + m.days, 0), status: 'sent', at: now() };
        s.bids.push(b); note(p.clientId, `${u.name} bid on "${p.title}"`, `#/project/${pid}`); return b.id;
      });
    },
    withdrawBid(me, bid) { change(() => { const b = find('bids', bid, 'This bid'); need(b.expertId === me, 'This is not your bid.'); need(['sent', 'shortlisted'].includes(b.status), 'This bid can no longer be withdrawn.');
      need(!s.contracts.some(c => c.bidId === bid && c.status === 'offered'), 'You have an offer for this bid. Accept or decline it first.'); b.status = 'withdrawn'; }); },
    markBid(me, bid, status) {
      change(() => { const b = find('bids', bid, 'This bid'), p = find('projects', b.projectId, 'This project'); need(p.clientId === me, 'Only the client can do this.');
        need(['sent', 'shortlisted', 'declined'].includes(b.status) && ['sent', 'shortlisted', 'declined'].includes(status), 'This bid can no longer be changed.');
        need(!s.contracts.some(c => c.bidId === bid && c.status === 'offered'), 'You already sent an offer for this bid.');
        b.status = status; if (status === 'shortlisted') note(b.expertId, `You were shortlisted for "${p.title}"`, `#/project/${p.id}`); });
    },

    // ---- chat
    openChatForBid(me, bid) {
      return change(() => { const b = find('bids', bid, 'This bid'), p = find('projects', b.projectId, 'This project'); need(p.clientId === me, 'Only the client can start this chat.'); need(b.status !== 'withdrawn', 'This bid was withdrawn.'); return thread(me, b.expertId, p.id).id; });
    },
    // Tutoring site: a tutor answers a posted request with a message, and the chat goes on from there.
    replyToPost(me, pid, body) {
      return change(() => {
        const u = role(me, 'expert'); need(u.status === 'approved', 'Your profile must be approved before you can reply.');
        const p = find('projects', pid, 'This request'); need(p.status === 'open' && p.teach, 'This request is no longer open.'); need(!user(p.clientId).suspended, 'This request is no longer open.');
        need(!s.threads.some(t => t.projectId === pid && t.expertId === me && s.messages.some(m => m.threadId === t.id && m.from === me)), 'You already replied. Go on in the chat.');
        need(s.messages.filter(m => m.reply && m.from === me && now() - m.at < DAY).length < 15, 'You have replied to 15 requests today. Try again tomorrow.');
        const r = hideContacts(text(body, 3000, 'Your message', 20)), t = thread(p.clientId, me, pid);
        s.messages.push({ id: id('g'), threadId: t.id, from: me, text: r.text, hidden: r.hidden, reply: true, files: [], at: now() }); t.seen[me] = now();
        note(p.clientId, `${u.name} replied to "${p.title}"`, `#/chat/${t.id}`); return t.id;
      });
    },
    replies(pid) { const by = new Set(s.messages.filter(m => m.reply).map(m => m.threadId)); return s.threads.filter(t => t.projectId === pid && by.has(t.id)); },
    // Ask a question before booking.
    openChat(me, eid) {
      return change(() => {
        role(me, 'client'); const e = user(eid); need(e.role === 'expert' && e.status === 'approved' && !e.suspended, 'This person is not available.');
        const old = s.threads.find(t => t.clientId === me && t.expertId === eid && !t.projectId); if (old) return old.id;
        need(s.threads.filter(t => t.clientId === me && !t.projectId && now() - t.at < DAY).length < 10, 'You have started 10 new chats today. Try again tomorrow.'); return thread(me, eid, null).id;
      });
    },
    sendMessage(me, tid, body, fl = []) {
      return change(() => {
        const t = find('threads', tid, 'This chat'); const u = actor(me); need(t.clientId === me || t.expertId === me, 'You are not part of this chat.');
        const f = files(fl), raw = String(body || '').trim(); need(raw || f.length, 'Write a message first.'); need(raw.length <= 3000, 'Keep messages under 3,000 characters.');
        const r = contactsOpen(t) ? { text: raw, hidden: false } : hideContacts(raw);
        s.messages.push({ id: id('g'), threadId: tid, from: me, text: r.text, hidden: r.hidden, files: f, at: now() });
        t.seen[me] = now();
        const to = t.clientId === me ? t.expertId : t.clientId;
        const old = s.notes.find(n => n.to === to && !n.read && n.link === `#/chat/${tid}`);
        if (old) { old.at = now(); } else note(to, `New message from ${u.name}`, `#/chat/${tid}`);
        return r.hidden;
      });
    },
    seeChat(me, tid) { load(); const t = s.threads.find(x => x.id === tid); if (!t || (t.clientId !== me && t.expertId !== me) || !api.unread(me, tid)) return; change(() => { const x = s.threads.find(y => y.id === tid); x.seen[me] = now(); s.notes.forEach(n => { if (n.to === me && n.link === `#/chat/${tid}`) n.read = true; }); }); },
    unread(me, tid) { return s.threads.filter(t => (!tid || t.id === tid) && (t.clientId === me || t.expertId === me)).reduce((a, t) => a + s.messages.filter(m => m.threadId === t.id && m.from && m.from !== me && m.at > (t.seen[me] || 0)).length, 0); },

    // ---- offers and contracts
    sendOffer(me, { bidId, expertId, projectId, title, scope, milestones, mode }) {
      return change(() => {
        const u = role(me, 'client'); let bid = null, p = null;
        if (bidId) { bid = find('bids', bidId, 'This bid'); need(['sent', 'shortlisted', 'declined'].includes(bid.status), 'This bid is no longer open.'); expertId = bid.expertId; projectId = bid.projectId; }
        if (projectId) { p = find('projects', projectId, 'This project'); need(p.clientId === me, 'Only the owner can hire for this project.'); need(p.status === 'open', 'This project is no longer open.');
          need(!s.contracts.some(c => c.projectId === projectId && c.status === 'offered'), 'You already have an open offer for this project. Withdraw it first.'); }
        const e = user(expertId); need(e.role === 'expert' && e.status === 'approved' && !e.suspended, 'This expert is not available.');
        const lesson = p ? p.teach?.mode : mode ? oneOf(mode, MODE, 'Choose online or in person.') : null; safeTutor(e, lesson);
        const ms = cleanMilestones(milestones), t = thread(me, expertId, projectId);
        const c = { id: id('c'), clientId: me, expertId, projectId: projectId || null, bidId: bidId || null, threadId: t.id, lesson: lesson || null,
          title: hideContacts(text(title, 100, 'Contract title', 5)).text, scope: hideContacts(text(scope, 4000, 'Scope of work', 20)).text, status: 'offered', at: now(),
          fees: fees(), milestones: ms.map(m => ({ id: id('m'), ...m, status: 'draft', history: [] })) };
        s.contracts.push(c); sys(t.id, `${u.name} sent an offer: ${c.title}`);
        note(expertId, `${u.name} sent you an offer: ${c.title}`, `#/contract/${c.id}`); return c.id;
      });
    },
    // One free first lesson or small task with each person who offers it. No money moves.
    trialBlock(me, eid) {
      const e = s.users.find(u => u.id === eid), mine = s.contracts.filter(c => c.clientId === me);
      if (!s.settings.freeTrials || !e?.trial || !e.available || e.status !== 'approved') return 'This person does not offer a free trial right now.';
      if (mine.some(c => c.expertId === eid && ['offered', 'active', 'completed'].includes(c.status))) return `You have already worked with ${e.name} or asked for a trial.`;
      if (mine.filter(c => c.trial && ['offered', 'active'].includes(c.status)).length >= 3) return 'You can have 3 free trials open at once. Finish one first.';
      return '';
    },
    askTrial(me, eid, { topic, when, mode }) {
      return change(() => {
        const u = role(me, 'client'), e = user(eid), no = api.trialBlock(me, eid); need(!no, no); const lessons = (e.cats || [e.category]).some(teaches);
        if (lessons) { oneOf(mode, e.modes, 'Choose how the lesson takes place.'); safeTutor(e, mode); }
        const about = hideContacts(text(topic, 1000, lessons ? 'What you want to learn' : 'The small task', 10)).text, times = hideContacts(text(when, 200, 'Good days and times', 3)).text, t = thread(me, eid, null), title = lessons ? 'Free trial lesson' : 'Free small task';
        const c = { id: id('c'), clientId: me, expertId: eid, projectId: null, bidId: null, threadId: t.id, trial: true, lesson: lessons ? mode : null, title, scope: `${about}\n\nGood days and times: ${times}`, status: 'offered', at: now(), fees: { expert: 0, client: 0 }, milestones: [{ id: id('m'), title, amount: 0, days: 7, status: 'draft', history: [] }] };
        s.contracts.push(c); sys(t.id, `${u.name} asked for a ${title.toLowerCase()}.`); note(eid, `${u.name} asked for a ${title.toLowerCase()}`, `#/contract/${c.id}`); return c.id;
      });
    },
    cancelTrial(me, cid) {
      change(() => { const c = contractFor(cid, me); active(c); need(c.trial && c.milestones[0].status === 'funded', 'This trial can no longer be cancelled.'); c.status = 'cancelled'; c.closedAt = now(); c.milestones[0].status = 'draft'; sys(c.threadId, `${user(me).name} cancelled the free trial.`); note(me === c.clientId ? c.expertId : c.clientId, `${user(me).name} cancelled the free trial`, `#/contract/${cid}`); });
    },
    answerOffer(me, cid, yes) {
      change(() => {
        const c = contractFor(cid, me, 'expert'); need(c.status === 'offered', 'This offer is no longer open.'); const e = user(me);
        if (!yes) { c.status = 'declined'; sys(c.threadId, `${e.name} declined the offer.`); note(c.clientId, `${e.name} declined your offer`, `#/contract/${cid}`); return; }
        c.status = 'active'; c.startedAt = now();
        if (c.trial) { const m = c.milestones[0]; m.status = 'funded'; m.clientFee = 0; m.fundedAt = now(); sys(c.threadId, `${e.name} accepted the free trial. Agree the time here in chat.`); note(c.clientId, `${e.name} accepted your free trial. Agree the time in chat`, `#/chat/${c.threadId}`); return; }
        if (c.projectId) { const p = find('projects', c.projectId, 'This project'); p.status = 'hired'; if (c.bidId) find('bids', c.bidId, 'This bid').status = 'hired'; else s.bids.filter(b => b.projectId === p.id && b.expertId === me && b.status !== 'withdrawn').forEach(b => { b.status = 'hired'; }); endBids(p); }
        sys(c.threadId, `${e.name} accepted the offer. The first milestone can now be funded.`);
        note(c.clientId, `${e.name} accepted. Fund the first milestone so work can start`, `#/contract/${cid}`);
      });
    },
    withdrawOffer(me, cid) { change(() => { const c = contractFor(cid, me, 'client'); need(c.status === 'offered', 'This offer was already answered.'); c.status = 'withdrawn'; sys(c.threadId, 'The offer was withdrawn.'); note(c.expertId, `The offer "${c.title}" was withdrawn`, `#/contract/${cid}`); }); },
    addMilestone(me, cid, f) { change(() => { const c = contractFor(cid, me, 'client'); active(c); need(!c.trial, 'Book this person to continue after the trial.'); need(c.milestones.length < 20, 'Use 20 milestones or fewer.'); const [m] = cleanMilestones([f]); c.milestones.push({ id: id('m'), ...m, status: 'draft', history: [] }); sys(c.threadId, `New milestone added: ${m.title}`); note(c.expertId, `New milestone added: ${m.title}`, `#/contract/${cid}`); }); },
    removeMilestone(me, cid, mid) { change(() => { const c = contractFor(cid, me, 'client'); active(c); const m = stone(c, mid); need(m.status === 'draft', 'Only an unfunded milestone can be removed.'); need(c.milestones.length > 1, 'A contract needs at least one milestone.'); c.milestones = c.milestones.filter(x => x.id !== mid); sys(c.threadId, `Milestone removed: ${m.title}`); }); },
    cost(cid, mid) { const c = find('contracts', cid, 'This contract'), m = stone(c, mid); const fee = m.clientFee ?? pct(m.amount, c.fees.client); return { amount: m.amount, fee, total: m.amount + fee, expertFee: pct(m.amount, c.fees.expert), expertGets: m.amount - pct(m.amount, c.fees.expert) }; },
    fund(me, cid, mid) {
      change(() => { const c = contractFor(cid, me, 'client'); active(c); const m = stone(c, mid); need(m.status === 'draft', 'This milestone is already funded.');
        m.clientFee = pct(m.amount, c.fees.client); const sum = m.amount + m.clientFee;
        post('fund', [['client:' + me, -sum], ['hold', sum]], { contractId: cid, milestoneId: mid });
        m.status = 'funded'; m.fundedAt = now(); sys(c.threadId, `"${m.title}" is funded. Work can start.`); note(c.expertId, `"${m.title}" is funded. You can start work`, `#/contract/${cid}`); });
    },
    submitWork(me, cid, mid, body, fl) {
      change(() => { const c = contractFor(cid, me, 'expert'); active(c); const m = stone(c, mid); need(m.status === 'funded', 'Only a funded milestone can be delivered.');
        m.history.push({ kind: 'work', by: me, text: text(body, 2000, 'Delivery note', 5), files: files(fl), at: now() }); m.status = 'submitted'; m.submittedAt = now(); m.reminded = [];
        sys(c.threadId, `Work delivered for "${m.title}".`); note(c.clientId, `Work delivered for "${m.title}". Check it and approve`, `#/contract/${cid}`); });
    },
    askChanges(me, cid, mid, body) {
      change(() => { const c = contractFor(cid, me, 'client'); active(c); const m = stone(c, mid); need(m.status === 'submitted', 'There is no delivered work to change.');
        m.history.push({ kind: 'changes', by: me, text: text(body, 2000, 'What to change', 5), files: [], at: now() }); m.status = 'funded'; delete m.submittedAt;
        sys(c.threadId, `Changes requested for "${m.title}".`); note(c.expertId, `Changes requested for "${m.title}"`, `#/contract/${cid}`); });
    },
    approve(me, cid, mid) {
      change(() => { const c = contractFor(cid, me, 'client'); active(c); const m = stone(c, mid); need(m.status === 'submitted', 'There is no delivered work to approve.');
        release(c, m, m.amount, 'release'); if (c.trial) { sys(c.threadId, 'The free trial is done. Please rate each other.'); note(c.expertId, 'Your free trial was confirmed. Rate your client', `#/contract/${cid}`); return; }
        sys(c.threadId, `"${m.title}" was approved and paid.`); note(c.expertId, `"${m.title}" was approved. The money is in your balance`, '#/earnings'); });
    },
    refundByExpert(me, cid, mid) {
      change(() => { const c = contractFor(cid, me, 'expert'); active(c); const m = stone(c, mid); need(!c.trial, 'A free trial has nothing to refund.'); need(['funded', 'submitted'].includes(m.status), 'This milestone cannot be refunded.');
        release(c, m, 0, 'refund'); sys(c.threadId, `"${m.title}" was refunded to the client.`); note(c.clientId, `"${m.title}" was refunded to you`, `#/contract/${cid}`); });
    },
    openDispute(me, cid, mid, body) {
      change(() => { const c = contractFor(cid, me); active(c); const m = stone(c, mid); need(!c.trial, 'Report the person instead. A free trial has no money to settle.'); need(['funded', 'submitted'].includes(m.status), 'Only a funded milestone can be disputed.');
        m.dispute = { by: me, reason: text(body, 2000, 'What went wrong', 20), at: now(), was: m.status }; m.status = 'disputed';
        sys(c.threadId, `A dispute was opened for "${m.title}". The money stays protected until the team decides.`);
        note(me === c.clientId ? c.expertId : c.clientId, `A dispute was opened for "${m.title}"`, `#/contract/${cid}`); noteAdmins(`New dispute: ${m.title}`, '#/admin/disputes'); });
    },
    closeContract(me, cid) {
      change(() => { const c = contractFor(cid, me); active(c); need(!c.milestones.some(m => ['funded', 'submitted', 'disputed'].includes(m.status)), 'Finish or refund the funded milestones first.');
        const worked = c.milestones.some(m => m.status === 'paid'); c.milestones = c.milestones.filter(m => m.status !== 'draft' || !worked); c.status = worked ? 'completed' : 'cancelled'; c.closedAt = now();
        sys(c.threadId, worked ? 'The contract is complete. Please rate each other.' : 'The contract was cancelled.');
        const other = me === c.clientId ? c.expertId : c.clientId; note(other, worked ? `"${c.title}" is complete. Leave a rating` : `"${c.title}" was cancelled`, `#/contract/${cid}`); });
    },
    // Clients rate when the work is paid. For lessons they can rate from the first paid month and update it later.
    review(me, cid, f) {
      return change(() => { const c = contractFor(cid, me), old = s.reviews.find(r => r.contractId === cid && r.from === me); need(api.canReview(c, me), old ? 'You already rated this contract.' : 'You can rate after the work is paid.');
        const u = user(me), to = me === c.clientId ? c.expertId : c.clientId, why = doubts(u, to), held = mustCheck(u, why), d = { stars: whole(f.stars || 0, 'Star rating', 1, 5), text: hideContacts(String(f.text || '').trim().slice(0, 1000)).text, at: now(), state: held ? 'held' : 'live', why };
        if (old) Object.assign(old, d, { updated: true }); else s.reviews.push({ id: id('r'), contractId: cid, from: me, to, ...(c.trial ? { trial: true } : {}), ...d });
        if (c.status === 'active' && !c.lesson) { c.status = 'completed'; c.closedAt = now(); sys(c.threadId, 'The contract is complete. Please rate each other.'); }
        if (held) noteAdmins(`A review by ${u.name} needs a check`, '#/admin/reviews'); else told(to, me, cid, old); return held;
      });
    },

    // ---- earnings
    wallet(me) {
      let held = 0; for (const c of s.contracts) if (c.expertId === me) for (const m of c.milestones) if (['funded', 'submitted', 'disputed'].includes(m.status)) held += m.amount - pct(m.amount, c.fees.expert);
      return { available: balance('user:' + me), held, pending: s.payouts.filter(p => p.userId === me && p.status === 'requested').reduce((a, p) => a + p.amount, 0), paid: s.payouts.filter(p => p.userId === me && p.status === 'paid').reduce((a, p) => a + p.amount, 0) };
    },
    requestPayout(me, f) {
      change(() => { const u = role(me, 'expert'); need(u.idCheck === 'verified', 'Finish your ID check before the first payout.');
        const amount = whole(f.amount, 'Payout amount', 1000), last4 = String(f.last4 || '').trim(); need(amount <= balance('user:' + me), 'That is more than your balance.');
        text(f.bank, 60, 'Bank'); need(/^\d{4}$/.test(last4), 'Enter the last 4 digits only.');
        const p = { id: id('o'), userId: me, amount, bank: String(f.bank), last4, status: 'requested', at: now() }; s.payouts.push(p);
        post('payout', [['user:' + me, -amount], ['payouts', amount]], { payoutId: p.id, userId: me }); noteAdmins(`${u.name} asked for a payout`, '#/admin/payouts'); });
    },

    // ---- notices and reports
    readNotes(me) { load(); if (s.notes.some(n => n.to === me && !n.read)) change(() => { s.notes.forEach(n => { if (n.to === me) n.read = true; }); }); },
    report(me, kind, target, body) { change(() => { const u = actor(me); need(['project', 'person'].includes(kind), 'Choose what to report.'); s.reports.push({ id: id('x'), by: me, kind, target, text: text(body, 1000, 'What is wrong', 10), at: now(), done: false }); noteAdmins(`${u.name} sent a report`, '#/admin/reports'); }); },

    // ---- admin
    admin: {
      expert(me, uid, ok, why) { change(() => { role(me, 'admin'); const u = user(uid); need(u.role === 'expert' && u.status === 'pending', 'This profile is not waiting for approval.'); u.status = ok ? 'approved' : 'rejected'; u.rejectNote = ok ? '' : text(why, 300, 'Reason', 5); note(uid, ok ? 'Your profile is approved. You can bid now' : 'Your profile needs changes', ok ? '#/projects' : '#/profile'); }); },
      qual(me, uid, qid, ok) { change(() => { role(me, 'admin'); const u = user(uid), q = (u.quals || []).find(x => x.id === qid); need(q && q.state === 'pending', 'This certificate is not waiting for a check.'); q.state = ok ? 'checked' : 'rejected'; note(uid, ok ? `"${q.title}" is checked and shown on your profile` : `The certificate for "${q.title}" was not accepted. Remove it and add a clearer copy`, '#/profile'); }); },
      // Publish or hide a review. "trust" lets this client's next reviews appear without waiting.
      review(me, rid, ok, trust) { change(() => { role(me, 'admin'); const x = find('reviews', rid, 'This review'), was = x.state || 'live'; need(was !== (ok ? 'live' : 'hidden'), 'This review was already handled.'); x.state = ok ? 'live' : 'hidden'; if (ok && trust) user(x.from).trusted = true; if (ok && was === 'held') told(x.to, x.from, x.contractId, false); }); },
      idCheck(me, uid, ok) { change(() => { role(me, 'admin'); const u = user(uid); need(u.idCheck === 'pending', 'There is no ID check waiting.'); u.idCheck = ok ? 'verified' : 'rejected'; note(uid, ok ? 'Your ID check is done. You can take payouts' : 'Your ID check was not accepted. Try again', '#/earnings'); }); },
      settle(me, cid, mid, expertPart, why) {
        change(() => { role(me, 'admin'); const c = find('contracts', cid, 'This contract'), m = stone(c, mid); need(m.status === 'disputed', 'This dispute is already settled.');
          const part = whole(expertPart, 'Amount for the expert', 0, m.amount); m.dispute.decision = text(why, 1000, 'Reason for the decision', 10); m.dispute.settledAt = now(); m.dispute.expertPart = part;
          release(c, m, part, 'settle'); sys(c.threadId, `Dispute settled for "${m.title}". ${m.dispute.decision}`);
          for (const x of [c.clientId, c.expertId]) note(x, `The dispute for "${m.title}" is settled`, `#/contract/${cid}`); });
      },
      payout(me, oid, ok) { change(() => { role(me, 'admin'); const p = find('payouts', oid, 'This payout'); need(p.status === 'requested', 'This payout is already handled.'); p.status = ok ? 'paid' : 'rejected'; p.doneAt = now();
        post(ok ? 'payout-sent' : 'payout-returned', [['payouts', -p.amount], [ok ? 'bank' : 'user:' + p.userId, p.amount]], { payoutId: oid, userId: p.userId }); note(p.userId, ok ? 'Your payout was sent to your bank' : 'Your payout was returned to your balance', '#/earnings'); }); },
      project(me, pid, status) { change(() => { role(me, 'admin'); const p = find('projects', pid, 'This project'); need(status === 'open' ? ['review', 'removed'].includes(p.status) : status === 'removed' && ['open', 'review'].includes(p.status), 'This project cannot be changed.');
        need(status === 'open' || !s.contracts.some(c => c.projectId === pid && c.status === 'offered'), 'This project has an open offer.'); p.status = status; if (status === 'open') announce(p); note(p.clientId, status === 'open' ? `"${p.title}" is live` : `"${p.title}" was removed by the team`, `#/project/${pid}`); }); },
      suspend(me, uid, yes) { change(() => { role(me, 'admin'); const u = user(uid); need(u.role !== 'admin', 'An admin cannot be suspended.'); u.suspended = !!yes; }); },
      reportDone(me, xid) { change(() => { role(me, 'admin'); find('reports', xid, 'This report').done = true; }); },
      category(me, name, list, teach) { change(() => { role(me, 'admin'); const n = text(name, 50, 'Category name', 2); need(!s.categories.some(c => c.name.toLowerCase() === n.toLowerCase()), 'This category already exists.'); const sk = skills(String(list || '').split(',')); need(sk.length, 'Add at least one skill.'); s.categories.push({ id: id('k'), name: n, skills: sk, ...(teach ? { teach: true } : {}) }); }); },
      settings(me, f) { change(() => { role(me, 'admin'); Object.assign(s.settings, { expertFee: whole(f.expertFee, 'Expert fee', 0, 50), clientFee: whole(f.clientFee, 'Client fee', 0, 50), releaseDays: whole(f.releaseDays, 'Automatic payment days', 2, 60), bidsPerMonth: whole(f.bidsPerMonth, 'Bids per month', 1, 1000), reviewProjects: !!f.reviewProjects, freeTrials: !!f.freeTrials, openJoin: !!f.openJoin, feeFreeUntil: f.feeFreeUntil ? (need(/^\d{4}-\d{2}-\d{2}$/.test(f.feeFreeUntil), 'Choose a date.'), f.feeFreeUntil) : '' }); }); },
      skipDays(me, n) { change(() => { role(me, 'admin'); s.offset += whole(n, 'Days', 1, 365) * DAY; tick(); }); },
      stats() {
        const p = s.projects.filter(x => x.status !== 'removed'), hired = p.filter(x => x.status === 'hired').length, by = {}; p.forEach(x => { by[x.clientId] = (by[x.clientId] || 0) + 1; }); const clients = Object.values(by);
        return { projects: p.length, bidsPer: p.length ? s.bids.filter(b => b.status !== 'withdrawn' && p.some(x => x.id === b.projectId)).length / p.length : 0, hireRate: p.length ? hired / p.length : 0, repeat: clients.length ? clients.filter(n => n > 1).length / clients.length : 0,
          held: balance('hold'), earned: balance('platform'), owed: s.users.reduce((a, u) => a + (u.role === 'expert' ? balance('user:' + u.id) : 0), 0) + balance('payouts'), check: s.ledger.reduce((a, t) => a + t.lines.reduce((b, l) => b + l[1], 0), 0) };
      },
    },

    // ---- reading
    get state() { return s; }, now, load, balance, pct, total, contactsOpen,
    refresh() { load(); const n = s.contracts.some(c => c.milestones.some(m => m.status === 'submitted')); if (n) { const before = JSON.stringify(s); tick(); if (JSON.stringify(s) !== before) write(); } },
    rating(uid) { const r = shown(uid); return { n: r.length, avg: r.length ? r.reduce((a, x) => a + x.stars, 0) / r.length : 0 }; },
    stats, match, counted, shown, fees,
    canReview(c, me) {
      if (c.clientId !== me && c.expertId !== me) return false; const old = s.reviews.find(r => r.contractId === c.id && r.from === me), paid = c.milestones.some(m => m.status === 'paid');
      if (c.status === 'completed') return !old || (c.lesson && me === c.clientId && now() - c.closedAt < 14 * DAY);
      if (c.status !== 'active' || me !== c.clientId || !paid) return false;
      return c.lesson ? true : !old && !c.milestones.some(m => ['draft', 'funded', 'submitted', 'disputed'].includes(m.status));
    },
    jobsDone(uid) { return s.contracts.filter(c => c.status === 'completed' && (c.expertId === uid || c.clientId === uid)).length; },
    subscribe(f) { subs.add(f); return () => subs.delete(f); },
    reset() { storage.removeItem(key); load(); subs.forEach(f => f()); },
    raw: { change: fn => change(() => fn(s, id)), blank },
  };
  function told(to, from, cid, old) { note(to, `${user(from).name} ${old ? 'updated their' : 'left you a'} rating`, user(to).role === 'expert' ? `#/expert/${to}` : `#/contract/${cid}`); }
  function endBids(p) { s.bids.filter(b => b.projectId === p.id && ['sent', 'shortlisted'].includes(b.status)).forEach(b => { b.status = 'closed'; note(b.expertId, `"${p.title}" is closed to bids`, '#/bids'); }); }
  function announce(p) { s.users.filter(u => u.role === 'expert' && u.status === 'approved' && (u.cats || [u.category]).includes(p.category) && !u.suspended).forEach(u => note(u.id, `New project for you: ${p.title}`, `#/project/${p.id}`)); }
  load();
  return api;
}
