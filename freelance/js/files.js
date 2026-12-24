// Attached files are kept in this browser only (IndexedDB), never in the main data.
const MAX = 5 * 1024 * 1024;
let dbp;
const db = () => dbp ||= new Promise((ok, no) => {
  const r = indexedDB.open('velai_files', 1);
  r.onupgradeneeded = () => r.result.createObjectStore('f'); r.onsuccess = () => ok(r.result); r.onerror = () => { dbp = null; no(r.error); };
});
const run = async (mode, fn) => { const d = await db(); return new Promise((ok, no) => { const t = d.transaction('f', mode), q = fn(t.objectStore('f')); t.oncomplete = () => ok(q.result); t.onerror = t.onabort = () => no(t.error); }); };
export async function saveFiles(list) {
  const fs = [...list].filter(f => f && f.size);
  if (fs.length > 5) throw new Error('Attach up to 5 files at a time.');
  const big = fs.find(f => f.size > MAX); if (big) throw new Error(`"${big.name}" is larger than 5 MB.`);
  const out = [];
  for (const f of fs) { const id = crypto.randomUUID(); try { await run('readwrite', s => s.put(f, id)); } catch { throw new Error('This browser could not save the file.'); } out.push({ id, name: f.name, size: f.size, type: f.type }); }
  return out;
}
export async function openFile(id, name) {
  const f = await run('readonly', s => s.get(id)); if (!f) throw new Error('This file is not on this device.');
  const url = URL.createObjectURL(f), a = document.createElement('a'); a.href = url; a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(url), 60000);
}
export const clearFiles = () => run('readwrite', s => s.clear()).catch(() => {});
