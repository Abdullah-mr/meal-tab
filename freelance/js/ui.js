// Small building blocks shared by every screen. h`` escapes everything put into it.
class Raw { constructor(s) { this.s = s; } toString() { return this.s; } }
const esc = v => String(v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const put = v => v == null || v === false || v === true ? '' : v instanceof Raw ? v.s : Array.isArray(v) ? v.map(put).join('') : esc(v);
export const h = (p, ...v) => new Raw(p.reduce((a, s, i) => a + s + (i < v.length ? put(v[i]) : ''), ''));

export const lkr = n => 'LKR ' + Math.round(n).toLocaleString('en-US');
export const plural = (n, one, many = one + 's') => `${n} ${n === 1 ? one : many}`;
export function ago(t, now) {
  const m = Math.floor((now - t) / 60000); if (m < 1) return 'just now'; if (m < 60) return `${m} min ago`;
  const hr = Math.floor(m / 60); if (hr < 24) return plural(hr, 'hour') + ' ago'; const d = Math.floor(hr / 24); if (d < 14) return plural(d, 'day') + ' ago'; return date(t);
}
export const date = t => new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
export const time = t => new Date(t).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });

const I = {
  home: '<path d="M4 11 12 4l8 7v9h-5v-6H9v6H4z"/>', work: '<path d="M4 8h16v11H4zM9 8V5h6v3M4 13h16"/>', people: '<circle cx="9" cy="8" r="3.5"/><path d="M3 20c0-4 2.500-6 6-6s6 2 6 6M16 5a3.500 3.500 0 0 1 0 6.500M17.500 14.500c2.200.7 3.500 2.500 3.500 5.500"/>',
  chat: '<path d="M4 5h16v11H11l-5 4v-4H4z"/>', money: '<path d="M3 7h18v11H3z"/><circle cx="12" cy="12.500" r="2.500"/>', bell: '<path d="M6 17V11a6 6 0 0 1 12 0v6l1.500 1.500h-15zM10 21h4"/>', file: '<path d="M6 3h8l4 4v14H6zM14 3v4h4"/>',
  back: '<path d="m14.500 5-7 7 7 7"/>',
  star: '<path d="m12 3 2.700 5.800 6.300.8-4.600 4.300 1.200 6.200L12 17l-5.600 3.100 1.200-6.200L3 9.600l6.300-.8z"/>', check: '<path d="m5 13 4.500 4.500L19 7"/>', book: '<path d="M12 6.500C10 5 7 4.500 3.500 5v13c3.500-.5 6.500 0 8.500 1.500 2-1.500 5-2 8.500-1.500V5C17 4.500 14 5 12 6.500zM12 6.500v13"/>', speak: '<path d="M3 5h11v8H8l-3 3v-3H3zM17 9h4v8h-2v3l-3-3h-5v-1"/>', music: '<circle cx="7" cy="17.500" r="2.500"/><circle cx="17" cy="15.500" r="2.500"/><path d="M9.500 17.500V6l10-2v11.500M9.500 9.500l10-2"/>', fit: '<path d="M3 10v4M6 7v10M18 7v10M21 10v4M6 12h12"/>', shield: '<path d="M12 3l7.500 3v5.500c0 4.500-3 7.500-7.500 9.500-4.500-2-7.500-5-7.500-9.500V6zM8.500 12l2.500 2.500 4.500-5"/>', tag: '<path d="M4 4h8l8.500 8.500-8 8L4 12z"/><circle cx="8.500" cy="8.500" r="1.200"/>', cap: '<path d="m2.500 9.500 9.500-4.500 9.500 4.500-9.500 4.500zM6.500 11.500V16c3 2.500 8 2.500 11 0v-4.500M21.500 9.500V15"/>', pen: '<path d="m4 20 1-4.500L16.500 4 20 7.500 8.500 19zM14 6.500l3.500 3.500"/>',
  search: '<circle cx="11" cy="11" r="6"/><path d="m16 16 4.500 4.500"/>',
};
export const icon = (n, fill) => new Raw(`<svg class="i${fill ? ' fill' : ''}" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`);

export const STATE = { draft: 'Not funded', funded: 'Protected', submitted: 'Delivered', paid: 'Paid', disputed: 'Disputed', refunded: 'Refunded' };
// The ribbon: one woven stripe per milestone, as wide as its amount, coloured by where the money is.
export const ribbon = (ms, label = true) => h`<div class="ribbon" role="img" aria-label="${ms.map(m => `${m.title}: ${STATE[m.status || 'draft']}`).join(', ')}">${ms.map(m => h`<span class="s-${m.status || 'draft'}" style="flex-grow:${Math.round(Math.sqrt(m.amount))}">${label && h`<b>${m.title}</b>`}</span>`)}</div>`;
export const chip = (kind, words) => h`<span class="chip c-${kind}">${words}</span>`;
export const mstate = m => chip(m.status, STATE[m.status]);

const HUES = ['a', 'b', 'c', 'd', 'e'];
export const avatar = (u, big) => u.photo?.startsWith('data:image/jpeg;base64,') ? h`<img class="av${big ? ' big' : ''}" src="${u.photo}" alt="">` : h`<span class="av av-${HUES[[...u.id].reduce((a, c) => a + c.charCodeAt(0), 0) % 5]}${big ? ' big' : ''}" aria-hidden="true">${u.name.split(/\s+/).slice(0, 2).map(w => w[0]).join('').toUpperCase()}</span>`;
export const stars = r => r.n ? h`<span class="stars" aria-label="${r.avg.toFixed(1)} out of 5 from ${plural(r.n, 'rating')}">${icon('star', true)} ${r.avg.toFixed(1)} <small>(${r.n})</small></span>` : h`<span class="muted">No ratings yet</span>`;
export const empty = (msg, link, label) => h`<div class="empty"><p>${msg}</p>${link && h`<a class="btn" href="${link}">${label}</a>`}</div>`;

export const field = (label, control, hint) => h`<label class="field"><span>${label}</span>${control}${hint && h`<small>${hint}</small>`}</label>`;
export const input = (name, value = '', attrs = '') => h`<input name="${name}" value="${value}" ${new Raw(attrs)}>`;
export const area = (name, value = '', attrs = '') => h`<textarea name="${name}" ${new Raw(attrs)}>${value}</textarea>`;
export const select = (name, options, value, first, attrs = '') => h`<select name="${name}" ${new Raw(attrs)}>${first != null && h`<option value="">${first}</option>`}${options.map(o => { const [v, t] = Array.isArray(o) ? o : [o, o]; return h`<option value="${v}" ${new Raw(String(v) === String(value ?? '') ? 'selected' : '')}>${t}</option>`; })}</select>`;
export const checks = (name, options, on = []) => h`<div class="checks">${options.map(o => { const [v, t] = Array.isArray(o) ? o : [o, o]; return h`<label><input type="checkbox" name="${name}" value="${v}" ${new Raw((on || []).includes(v) ? 'checked' : '')}><span>${t}</span></label>`; })}</div>`;
// Categories in two groups: tutoring first, then everything else.
export const catSelect = (name, cats, value, first, attrs = '') => { const part = t => cats.filter(c => !!c.teach === t).map(c => h`<option value="${c.id}" ${new Raw(c.id === value ? 'selected' : '')}>${c.name}</option>`); return h`<select name="${name}" ${new Raw(attrs)}><option value="">${first}</option><optgroup label="Tutoring and classes">${part(true)}</optgroup><optgroup label="Work and services">${part(false)}</optgroup></select>`; };
export const fileInput = (label = 'Attach files') => field(label, h`<input type="file" name="files" multiple>`, 'Up to 5 files, 5 MB each.');
export const submit = (label, cls = '') => h`<p class="err" role="alert" hidden></p><button class="btn main ${cls}">${label}</button>`;
export const files = l => l?.length ? h`<ul class="files">${l.map(f => h`<li><button type="button" data-act="file" data-id="${f.id}" data-name="${f.name}">${icon('file')}<span>${f.name}</span><small>${f.size > 1048576 ? (f.size / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(f.size / 1024)) + ' KB'}</small></button></li>`)}</ul>` : '';

export const msRow = (m = {}, i = 0) => h`<li class="msrow"><label class="field grow"><span>Milestone name</span><input name="mtitle" maxlength="80" value="${m.title || ''}" required></label><label class="field"><span>Amount (LKR)</span><input name="mamount" inputmode="numeric" value="${m.amount || ''}" required></label><label class="field days"><span>Days</span><input name="mdays" inputmode="numeric" value="${m.days || ''}" required></label><button type="button" class="link danger" data-act="msDel">Remove</button></li>`;
export const msEditor = (list, who, fees, teach) => h`<fieldset class="mse" data-who="${who}" data-ef="${fees.expertFee}" data-cf="${fees.clientFee}"><legend>Milestones</legend><p class="muted">${teach ? 'For lessons, use one milestone for each month. Each month is funded and paid on its own.' : 'Split the work into steps. Each step is paid when it is approved.'}</p><details class="monthly" ${new Raw(teach ? 'open' : '')}><summary>Set up monthly payments</summary><div class="three"><label class="field"><span>Fee a month (LKR)</span><input data-fee inputmode="numeric" value="${teach?.fee || ''}"></label><label class="field"><span>Months</span><input data-months inputmode="numeric" value="${teach?.months || 3}"></label><button type="button" class="btn" data-act="monthly">Fill in</button></div></details><ol>${(list.length ? list : [{}]).map(msRow)}</ol><button type="button" class="btn small" data-act="msAdd">Add a milestone</button><p class="sum" aria-live="polite"></p></fieldset>`;
// One person's own rating, drawn as five stars.
export const oneRating = n => h`<span class="five" role="img" aria-label="${n} out of 5">${[1, 2, 3, 4, 5].map(i => h`<i class="${i <= n ? 'on' : ''}">${icon('star', true)}</i>`)}</span>`;
