import test from 'node:test';
import assert from 'node:assert/strict';
import { createStore, hideContacts, normalPhone, DAY } from '../js/store.js';
import { makeSeed } from '../js/seed.js';

const mem = () => { const m = new Map(); return { getItem: k => m.get(k) ?? null, setItem: (k, v) => m.set(k, v), removeItem: k => m.delete(k) }; };
const ms = (...a) => a.map(([title, amount, days = 3]) => ({ title, amount, days }));
function world() {
  let t = Date.UTC(2027, 0, 4); const st = createStore({ storage: mem(), key: 'k', clock: () => t++ });
  st.raw.change((s, id) => s.users.push({ id: id('u'), role: 'admin', name: 'A', phone: '0700000000', idCheck: 'verified' }));
  const admin = st.state.users[0].id, client = st.signup({ role: 'client', name: 'Client', phone: '0771234567', district: 'Kandy' });
  const mk = (name, phone) => { const e = st.signup({ role: 'expert', name, phone, district: 'Galle' }); st.saveProfile(e, { name, district: 'Galle', title: 'Web developer', category: 'web', skills: ['React'], languages: ['English'], rate: 5000, bio: 'x'.repeat(50), available: true }); return e; };
  const expert = mk('Expert', '0711234567'); st.admin.expert(admin, expert, true);
  const project = st.saveProject(client, { title: 'A project to test', category: 'web', about: 'y'.repeat(60), skills: [], min: 1000, max: 90000, days: 10 });
  return { st, admin, client, expert, project, mk, skip: d => { t += d * DAY; } };
}
function contract(w, list = ms(['One', 50000], ['Two', 10001])) {
  const b = w.st.placeBid(w.expert, w.project, { cover: 'z'.repeat(40), milestones: list });
  const c = w.st.sendOffer(w.client, { bidId: b, title: 'Contract', scope: 'q'.repeat(30), milestones: list });
  w.st.answerOffer(w.expert, c, true); const get = () => w.st.state.contracts.find(x => x.id === c); return { c, get, m: i => get().milestones[i] };
}
const zero = st => assert.equal(st.admin.stats().check, 0);

test('full job: fund, deliver, change, approve, payout', () => {
  const w = world(), { st, client, expert, admin } = w, k = contract(w);
  assert.throws(() => st.submitWork(expert, k.c, k.m(0).id, 'done now', []), /funded/);
  st.fund(client, k.c, k.m(0).id); assert.equal(st.balance('hold'), 52500); assert.throws(() => st.fund(client, k.c, k.m(0).id), /already/);
  st.submitWork(expert, k.c, k.m(0).id, 'done now', []); st.askChanges(client, k.c, k.m(0).id, 'fix it'); assert.throws(() => st.approve(client, k.c, k.m(0).id));
  st.submitWork(expert, k.c, k.m(0).id, 'done again', []); assert.throws(() => st.approve(expert, k.c, k.m(0).id), /client/); st.approve(client, k.c, k.m(0).id);
  assert.equal(st.balance('user:' + expert), 45000); assert.equal(st.balance('platform'), 7500); assert.equal(st.balance('hold'), 0);
  assert.throws(() => st.requestPayout(expert, { amount: 5000, bank: 'NDB Bank', last4: '1234' }), /ID check/);
  st.requestIdCheck(expert); st.admin.idCheck(admin, expert, true);
  assert.throws(() => st.requestPayout(expert, { amount: 45001, bank: 'NDB Bank', last4: '1234' }), /more than/);
  st.requestPayout(expert, { amount: 45000, bank: 'NDB Bank', last4: '1234' }); assert.throws(() => st.requestPayout(expert, { amount: 1000, bank: 'NDB Bank', last4: '1234' }));
  st.admin.payout(admin, st.state.payouts[0].id, false); assert.equal(st.balance('user:' + expert), 45000);
  st.requestPayout(expert, { amount: 45000, bank: 'NDB Bank', last4: '1234' }); st.admin.payout(admin, st.state.payouts[1].id, true); assert.equal(st.balance('bank'), 45000);
  st.closeContract(client, k.c); assert.equal(k.get().status, 'completed'); st.review(client, k.c, { stars: 5, text: 'ok' }); assert.throws(() => st.review(client, k.c, { stars: 5 }), /already/); zero(st);
});
test('silent client: reminders, then automatic payment', () => {
  const w = world(), { st, client, expert } = w, k = contract(w); st.fund(client, k.c, k.m(0).id); st.submitWork(expert, k.c, k.m(0).id, 'done now', []);
  w.skip(3.1); st.refresh(); w.skip(3); st.refresh(); assert.deepEqual(k.m(0).reminded, [3, 6]); assert.equal(k.m(0).status, 'submitted'); w.skip(1); st.refresh(); assert.equal(k.m(0).status, 'paid'); assert.equal(st.balance('user:' + expert), 45000); zero(st);
});
test('disputes balance for every split', () => {
  for (const part of [0, 1, 3333, 5000, 10000, 10001]) { const w = world(), { st, client, expert, admin } = w, k = contract(w); const m = k.m(1).id; st.fund(client, k.c, m); st.openDispute(expert, k.c, m, 'We do not agree about this work');
    w.skip(30); st.refresh(); assert.equal(k.m(1).status, 'disputed'); assert.throws(() => st.closeContract(client, k.c), /Finish/); st.admin.settle(admin, k.c, m, part, 'A fair decision here'); assert.equal(st.balance('hold'), 0); zero(st);
    if (!part) { assert.equal(st.balance('client:' + client), 0); assert.equal(st.balance('platform'), 0); assert.equal(k.m(1).status, 'refunded'); } }
});
test('permissions', () => {
  const w = world(), { st, client, expert, admin, project } = w; const other = w.mk('Other', '0721234567');
  assert.throws(() => st.placeBid(other, project, { cover: 'z'.repeat(40), milestones: ms(['a', 5000]) }), /approved/); assert.throws(() => st.admin.expert(client, other, true), /admin/);
  const k = contract(w); assert.throws(() => st.fund(other, k.c, k.m(0).id), /client/); assert.throws(() => st.sendMessage(other, k.get().threadId, 'hi'), /not part/); assert.throws(() => st.placeBid(expert, project, { cover: 'z'.repeat(40), milestones: ms(['a', 5000]) }), /not taking/);
  st.admin.suspend(admin, client, true); assert.throws(() => st.fund(client, k.c, k.m(0).id), /suspended/); assert.throws(() => st.signup({ role: 'client', name: 'Dup', phone: '+94 77 123 4567', district: 'Kandy' }), /already/); assert.throws(() => st.signup({ role: 'admin', name: 'Bad', phone: '0751234567', district: 'Kandy' }));
});
test('a failed action changes nothing', () => { const w = world(); const before = JSON.stringify(w.st.state); assert.throws(() => w.st.saveProject(w.client, { title: 'short' })); assert.equal(JSON.stringify(w.st.state), before); });
test('contacts are hidden until funded, amounts are not', () => {
  for (const x of ['call 077 123 4567', 'me@mail.com', '+94771234567', 'wa.me/94771234567', '0212223344', '94 77 123 4567']) assert.ok(hideContacts(x).hidden, x);
  for (const x of ['LKR 1,500,000 total', '150000', '2027-01-04', '12 pages in 30 days']) assert.ok(!hideContacts(x).hidden, x);
  const w = world(), k = contract(w), t = k.get().threadId; assert.equal(w.st.sendMessage(w.client, t, 'call 0771234567'), true); w.st.fund(w.client, k.c, k.m(0).id); assert.equal(w.st.sendMessage(w.client, t, 'call 0771234567'), false);
});
test('bid limit, one bid each, withdraw', () => { const w = world(), { st, expert, project } = w; const f = { cover: 'z'.repeat(40), milestones: ms(['a', 5000]) }; const b = st.placeBid(expert, project, f); assert.throws(() => st.placeBid(expert, project, f), /already/); st.withdrawBid(expert, b); st.placeBid(expert, project, f); assert.equal(st.bidsLeft(expert), 18); });
test('phone numbers', () => { assert.equal(normalPhone('+94 77 123 4567'), '0771234567'); assert.equal(normalPhone('771234567'), '0771234567'); assert.throws(() => normalPhone('0112345678')); });
test('sample data is consistent', () => { const s = makeSeed(); const st = createStore({ storage: mem(), key: 'k', seed: () => s }); zero(st); st.refresh(); assert.ok(st.balance('hold') > 0); assert.ok(s.contracts.length >= 4 && s.projects.length >= 9); assert.ok(Math.max(...s.messages.map(m => m.at)) <= Date.now()); });
test('tutoring: monthly fee, medium, and ID check for lessons in person', () => {
  const w = world(), { st, client, expert, admin } = w, base = { title: 'O/L Maths tutor needed', category: 'ol', about: 'y'.repeat(60), skills: ['Mathematics'], min: 5000, max: 5000, perWeek: 2, months: 3 };
  assert.throws(() => st.saveProject(client, { ...base, mode: 'online' }), /medium/); assert.throws(() => st.saveProject(client, { ...base, medium: 'Tamil', mode: 'home' }), /Town/);
  const p = st.saveProject(client, { ...base, medium: 'Tamil', mode: 'home', area: 'Nallur' }); assert.equal(st.state.projects.at(-1).days, 90);
  const list = ms(['Month 1', 5000, 30], ['Month 2', 5000, 30]), b = st.placeBid(expert, p, { cover: 'z'.repeat(40), milestones: list }), offer = { bidId: b, title: 'Lessons', scope: 'q'.repeat(30), milestones: list };
  assert.throws(() => st.sendOffer(client, offer), /ID check/); assert.throws(() => st.sendOffer(client, { ...offer, mode: 'online' }), /ID check/); st.requestIdCheck(expert); st.admin.idCheck(admin, expert, true); st.sendOffer(client, offer); assert.equal(st.state.contracts[0].lesson, 'home');
  assert.throws(() => st.saveProfile(expert, { name: 'Ex', district: 'Galle', title: 'Maths tutor', category: 'ol', skills: ['Mathematics'], languages: ['English'], rate: 5000, bio: 'x'.repeat(50) }), /how you give/);
  assert.throws(() => st.saveProfile(expert, { name: 'Ex', district: 'Galle', title: 'Maths tutor', category: 'ol', modes: ['online'], skills: ['Mathematics'], languages: ['English'], rate: 5000, bio: 'x'.repeat(50) }), /qualification/);
  st.saveProfile(expert, { name: 'Ex', district: 'Galle', title: 'Maths tutor', category: 'ol', cat2: 'web', cat3: 'ol', unit: 'month', modes: ['online', 'bad'], skills: ['Mathematics'], languages: ['English'], rate: 5000, bio: 'x'.repeat(50), qtitle: 'BSc Maths', qplace: 'Colombo', qyear: '2019', years: '4' }); const u = st.state.users.find(x => x.id === expert); assert.deepEqual(u.cats, ['ol', 'web']); assert.deepEqual(u.modes, ['online']);
});
test('ratings, badges and ranking', () => {
  const w = world(), { st, expert, admin } = w, two = w.mk('Two', '0721234567'); st.admin.expert(admin, two, true); let k = 0, client; const fresh = () => { client = st.signup({ role: 'client', name: 'Client ' + ++k, phone: '07800000' + (10 + k), district: 'Kandy' }); st.raw.change(s => { s.users.find(u => u.id === client).trusted = true; }); }; assert.equal(st.stats(expert).level, 'new'); assert.equal(st.stats(expert).score, st.stats(two).score);
  const job = (e, stars, bad) => { fresh(); w.skip(2); const c = st.sendOffer(client, { expertId: e, title: 'A small job', scope: 'q'.repeat(30), milestones: ms(['One', 5000]) }), m = () => st.state.contracts.find(x => x.id === c).milestones[0].id; st.answerOffer(e, c, true); assert.throws(() => st.review(client, c, { stars: 5 }), /after the work is paid/); st.fund(client, c, m()); assert.throws(() => st.review(client, c, { stars: 5 }), /after/); if (bad) return st.refundByExpert(e, c, m()); st.submitWork(e, c, m(), 'done now', []); st.approve(client, c, m()); assert.throws(() => st.review(e, c, { stars: 5 }), /after/); st.review(client, c, { stars, text: 'ok' }); assert.equal(st.state.contracts.find(x => x.id === c).status, 'completed'); assert.throws(() => st.review(client, c, { stars: 1 }), /already/); st.review(e, c, { stars: 5 }); };
  job(expert, 5); assert.equal(st.stats(expert).level, 'rising'); assert.ok(st.stats(expert).score > st.stats(two).score); job(two, 2); assert.equal(st.stats(two).level, ''); assert.ok(st.stats(two).score < st.stats(w.mk('Fresh', '0751234567')).score);
  job(expert, 5); job(expert, 5); assert.equal(st.stats(expert).level, 'rising'); st.requestIdCheck(expert); st.admin.idCheck(admin, expert, true); assert.equal(st.stats(expert).level, 'top'); const before = st.stats(expert).score; job(expert, 0, true); assert.ok(st.stats(expert).success < 1 && st.stats(expert).score < before);
  st.addQual(expert, { title: 'BSc', place: 'Colombo', year: 2020, files: [{ id: 'a', name: 'c.pdf' }] }); const q = () => st.state.users.find(u => u.id === expert).quals[0], mid = st.stats(expert).score; assert.equal(q().state, 'pending'); st.admin.qual(admin, expert, q().id, true); assert.equal(st.stats(expert).score, mid + 10);
});
test('lessons can be rated from the first month and updated', () => {
  const w = world(), { st, client, expert } = w, c = st.sendOffer(client, { expertId: expert, title: 'Lessons', scope: 'q'.repeat(30), mode: 'online', milestones: ms(['Month 1', 5000, 30], ['Month 2', 5000, 30]) }), m = st.state.contracts[0].milestones[0].id; st.answerOffer(expert, c, true); st.fund(client, c, m); st.submitWork(expert, c, m, 'lessons done', []); st.approve(client, c, m);
  st.raw.change(s => { s.users.find(u => u.id === client).trusted = true; }); st.review(client, c, { stars: 3, text: 'ok' }); st.review(client, c, { stars: 5, text: 'better' }); assert.equal(st.state.reviews.length, 1); assert.equal(st.rating(expert).avg, 5); assert.equal(st.state.contracts[0].status, 'active'); assert.throws(() => st.review(expert, c, { stars: 5 }));
});
test('private certificates and photos', async () => {
  const { viewFor } = await import('./view-for-test.mjs'); const w = world(), { st, client, expert, admin } = w; st.addQual(expert, { title: 'BSc', place: 'Colombo', files: [{ id: 'secret-file', name: 'c.pdf' }] });
  for (const x of [client, undefined]) { const v = JSON.stringify(viewFor(st, x)); assert.ok(!v.includes('secret-file') && !v.includes('pending') && v.includes('BSc')); } for (const x of [expert, admin]) assert.ok(JSON.stringify(viewFor(st, x)).includes('secret-file'));
  const f = { name: 'Client', district: 'Kandy' }; assert.throws(() => st.saveProfile(client, { ...f, photo: 'javascript:alert(1)' }), /photo/); assert.throws(() => st.saveProfile(client, { ...f, photo: 'data:image/svg+xml;base64,AAAA' }), /photo/); st.saveProfile(client, { ...f, photo: 'data:image/jpeg;base64,AAAA' });
});
test('free trial: once each, no money, contacts stay hidden', () => {
  const w = world(), { st, client, expert } = w, ask = { topic: 'I want help with algebra', when: 'Evenings', mode: 'online' }; assert.throws(() => st.askTrial(client, expert, ask), /does not offer/);
  st.raw.change(s => { s.users.find(u => u.id === expert).trial = true; }); const c = st.askTrial(client, expert, ask), get = () => st.state.contracts.find(x => x.id === c), m = get().milestones[0].id; assert.throws(() => st.askTrial(client, expert, ask), /already/); st.answerOffer(expert, c, true);
  assert.equal(st.sendMessage(client, get().threadId, 'call 0771234567'), true); assert.equal(st.sendMessage(expert, get().threadId, 'https://us05web.zoom.us/j/94512345678?pwd=a1 at 5'), false); assert.ok(st.state.messages.at(-1).text.includes('zoom.us/j/94512345678?pwd=a1'));
  for (const f of ['fund', 'refundByExpert']) assert.throws(() => st[f](f === 'fund' ? client : expert, c, m)); assert.throws(() => st.openDispute(client, c, m, 'I am not happy with this trial'), /no money/); assert.throws(() => st.addMilestone(client, c, { title: 'More', amount: 5000, days: 3 }), /Book/);
  st.submitWork(expert, c, m, 'lesson given', []); st.approve(client, c, m); assert.equal(get().status, 'completed'); assert.equal(st.state.ledger.length, 0); assert.equal(st.stats(expert).jobs, 0); assert.equal(st.stats(expert).trials, 1); assert.throws(() => st.askTrial(client, expert, ask), /already/); zero(st);
  const w2 = world(); w2.st.raw.change(s => { s.users.find(u => u.id === w2.expert).trial = true; }); const d = w2.st.askTrial(w2.client, w2.expert, ask); w2.st.answerOffer(w2.expert, d, true); w2.st.cancelTrial(w2.client, d); w2.st.askTrial(w2.client, w2.expert, ask); w2.st.admin.settings(w2.admin, { ...w2.st.state.settings, freeTrials: false }); assert.ok(w2.st.trialBlock(w2.client, w2.expert));
});
test('fake reviews: first ones wait, one per client, trials count less', () => {
  const w = world(), { st, expert, admin } = w; st.raw.change(s => { s.users.find(u => u.id === expert).trial = true; }); let k = 0;
  const trial = stars => { const cl = st.signup({ role: 'client', name: 'Friend ' + ++k, phone: '07800000' + (10 + k), district: 'Kandy' }), c = st.askTrial(cl, expert, { topic: 'I want help with algebra', when: 'Evenings', mode: 'online' }), m = st.state.contracts.at(-1).milestones[0].id; st.answerOffer(expert, c, true); st.submitWork(expert, c, m, 'lesson given', []); st.approve(cl, c, m); assert.equal(st.review(cl, c, { stars }), true); return { cl, r: st.state.reviews.at(-1) }; };
  const base = st.stats(expert).score, list = [5, 5, 5, 5, 5].map(trial); assert.equal(st.stats(expert).n, 0); assert.equal(st.stats(expert).score, base); assert.equal(st.stats(expert).level, 'new'); assert.ok(list[4].r.why.includes('Several reviews for this person in one day')); assert.throws(() => st.admin.review(expert, list[0].r.id, true), /admin/);
  list.forEach(x => st.admin.review(admin, x.r.id, true, true)); const s1 = st.stats(expert); assert.equal(s1.n, 3); assert.equal(s1.level, 'rising'); assert.ok(s1.score - base <= 6, 'five trial reviews move the score only a little: ' + (s1.score - base));
  const paid = () => { const c = st.sendOffer(list[0].cl, { expertId: expert, title: 'Paid work', scope: 'q'.repeat(30), milestones: ms(['One', 5000]) }), m = st.state.contracts.at(-1).milestones[0].id; st.answerOffer(expert, c, true); st.fund(list[0].cl, c, m); st.submitWork(expert, c, m, 'done now', []); st.approve(list[0].cl, c, m); w.skip(3); assert.equal(st.review(list[0].cl, c, { stars: 5 }), false); }; for (let i = 0; i < 4; i++) paid();
  assert.equal(st.counted(expert).filter(x => !x.trial).length, 1); assert.notEqual(st.stats(expert).level, 'top'); st.admin.review(admin, list[1].r.id, false); assert.equal(st.shown(expert).some(x => x.id === list[1].r.id), false);
});
test('launch offer and messages before booking', () => {
  const w = world(), { st, client, expert, admin } = w, g = st.state.settings; st.admin.settings(admin, { ...g, feeFreeUntil: '2027-01-10' }); assert.deepEqual(st.fees(), { expert: 0, client: 0 }); const k = contract(w); st.fund(client, k.c, k.m(0).id); assert.equal(st.balance('hold'), 50000); w.skip(7); assert.deepEqual(st.fees(), { expert: 10, client: 5 }); st.submitWork(expert, k.c, k.m(0).id, 'done now', []); st.approve(client, k.c, k.m(0).id); assert.equal(st.balance('user:' + expert), 50000); zero(st); assert.throws(() => st.admin.settings(admin, { ...g, feeFreeUntil: 'soon' }), /date/);
  const t = st.openChat(client, expert); assert.equal(st.openChat(client, expert), t); assert.throws(() => st.openChat(expert, client), /client/); assert.equal(st.sendMessage(client, t, 'Are you free on Monday? 0771234567'), true);
});
