// Decides what each person is allowed to receive. Anything not picked here never leaves the server.
const pick = (o, keys) => Object.fromEntries(keys.filter(k => o[k] !== undefined).map(k => [k, o[k]]));
const EXPERT = ['title', 'category', 'skills', 'bio', 'languages', 'rate', 'portfolio', 'available', 'cats', 'unit', 'modes', 'area', 'years', 'quals', 'trial'];

export function viewFor(st, meId) {
  const s = st.state, me = s.users.find(u => u.id === meId), base = { v: 1, seq: s.seq, offset: 0, categories: s.categories, settings: s.settings, reports: [] };
  const bidCount = p => s.bids.filter(b => b.projectId === p.id && b.status !== 'withdrawn').length;
  const jobs = u => ({ stats: st.stats(u.id) });
  // Certificates are seen only by their owner and the admin. Others see whether the team checked them.
  const safe = u => u.quals ? { ...u, quals: u.quals.map(({ files, ...q }) => ({ ...q, state: q.state === 'checked' ? 'checked' : 'none' })) } : u;
  if (me?.role === 'admin') {
    // The team can read a chat only while its contract has, or had, a dispute.
    const disputed = new Set(s.contracts.filter(c => c.milestones.some(m => m.dispute)).map(c => c.threadId));
    return { ...base, users: s.users.map(({ auth, ...u }) => ({ ...u, ...jobs(u) })), projects: s.projects.map(p => ({ ...p, bidCount: bidCount(p), replyCount: st.replies(p.id).length })), bids: s.bids, contracts: s.contracts, ledger: s.ledger, payouts: s.payouts,
      reports: s.reports, reviews: s.reviews.map(r => ({ ...r, title: s.contracts.find(c => c.id === r.contractId)?.title })), threads: s.threads.filter(t => disputed.has(t.id)), messages: s.messages.filter(m => disputed.has(m.threadId)), notes: s.notes.filter(n => n.to === meId).slice(-100) };
  }
  const mine = x => me && (x.clientId === me.id || x.expertId === me.id);
  const contracts = s.contracts.filter(mine), threads = s.threads.filter(mine), cids = new Set(contracts.map(c => c.id)), tids = new Set(threads.map(t => t.id));
  const myProjects = new Set(me ? s.projects.filter(p => p.clientId === me.id).map(p => p.id) : []);
  const bids = me ? s.bids.filter(b => b.expertId === me.id || myProjects.has(b.projectId)) : [];
  const linked = new Set([...bids.map(b => b.projectId), ...threads.map(t => t.projectId), ...contracts.map(c => c.projectId)]);
  const live = id => { const u = s.users.find(x => x.id === id); return u && !u.suspended; };
  const projects = s.projects.filter(p => (p.status === 'open' && live(p.clientId)) || myProjects.has(p.id) || (linked.has(p.id) && p.status !== 'review'))
    .map(({ invited, ...p }) => ({ ...p, invited: p.clientId === meId ? invited : [], bidCount: bidCount(p), replyCount: st.replies(p.id).length }));
  // A review waiting for a check is seen only by its writer. The person reviewed is not told.
  const reviews = s.reviews.filter(r => (r.state || 'live') === 'live' || (me && r.from === me.id)).map(({ why, ...r }) => r).map(r => ({ ...r, title: s.contracts.find(c => c.id === r.contractId)?.title }));
  const need = new Set([meId, ...projects.map(p => p.clientId), ...bids.map(b => b.expertId), ...reviews.flatMap(r => [r.from, r.to]), ...contracts.flatMap(c => [c.clientId, c.expertId]), ...threads.flatMap(t => [t.clientId, t.expertId])]);
  const users = s.users.filter(u => need.has(u.id) || (u.role === 'expert' && u.status === 'approved' && !u.suspended)).map(u => {
    if (u.id === meId) { const { auth, ...own } = u; return { ...own, ...jobs(u) }; }
    return { ...safe(pick(u, ['id', 'role', 'name', 'photo', 'district', 'at', 'about', 'status', 'suspended', ...(u.role === 'expert' ? EXPERT : [])])), idCheck: u.idCheck === 'verified' ? 'verified' : 'none', ...jobs(u) };
  });
  return { ...base, users, projects, bids, contracts, reviews,
    threads: threads.map(t => ({ ...t, seen: { [meId]: t.seen[meId] || 0 } })), messages: s.messages.filter(m => tids.has(m.threadId)),
    ledger: me ? s.ledger.filter(t => cids.has(t.contractId) || t.userId === me.id) : [], payouts: me ? s.payouts.filter(p => p.userId === me.id) : [], notes: me ? s.notes.filter(n => n.to === me.id).slice(-100) : [] };
}
