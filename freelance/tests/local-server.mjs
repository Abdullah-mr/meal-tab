// Runs the shared mode on this computer: real server rules + a real Postgres (PGlite) + a pretend login service.
// Set FULL=1 for the parked marketplace screens (tests/shared.cjs); leave it out for tests/tutors.cjs.
// Usage: PGLITE=/path/to/@electric-sql/pglite/dist/index.js node tests/local-server.mjs
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto'; import { fileURLToPath } from 'node:url';
const { PGlite } = await import(process.env.PGLITE || '@electric-sql/pglite');
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), PORT = 8124, tmp = fs.mkdtempSync('/tmp/core-');
for (const f of ['server/core.js', 'server/view.js', 'js/store.js', 'js/config.js']) fs.copyFileSync(path.join(root, f), path.join(tmp, path.basename(f)));
fs.writeFileSync(tmp + '/package.json', '{"type":"module"}');
const { makeCore, AppError } = await import(tmp + '/core.js'), { DEFAULT_SETTINGS, CATEGORIES } = await import(tmp + '/config.js');
const pg = new PGlite();
await pg.exec(`create role anon; create role authenticated; create schema auth; create function auth.uid() returns uuid language sql as 'select null::uuid'; create schema storage;
  create table storage.buckets (id text, name text, public bool, file_size_limit bigint); create table storage.objects (bucket_id text, name text); create function storage.foldername(text) returns text[] language sql as $$ select string_to_array($1, '/') $$;`);
await pg.exec(fs.readFileSync(root + '/server/schema.sql', 'utf8'));
await pg.query('insert into app.meta (id, settings, join_code, setup_hash) values (1, $1, $2, $3)', [DEFAULT_SETTINGS, 'testcode', crypto.createHash('sha256').update('setupkey').digest('hex')]);
for (const c of CATEGORIES) await pg.query("insert into app.docs (kind, id, data) values ('categories', $1, $2)", [c.id, c]);
const logins = new Map(), files = new Map(), tokens = new Map(); let skip = 0;
const auth = { user: async t => tokens.get(t) || null, create: async (email, pw) => { if (logins.has(email)) return null; const id = crypto.randomUUID(); logins.set(email, { id, pw }); return id; }, remove: async id => { for (const [k, v] of logins) if (v.id === id) logins.delete(k); }, setPassword: async (id, pw) => { for (const v of logins.values()) if (v.id === id) v.pw = pw; }, sign: async (id, name) => `http://localhost:${PORT}/signed/${id}?download=${encodeURIComponent(name)}` };
const handle = makeCore({ auth, clock: () => Date.now() + skip, tx: fn => pg.transaction(t => fn(async (q, p = []) => (await t.query(q, p)).rows)) });
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.woff2': 'font/woff2', '.png': 'image/png' };
http.createServer(async (req, res) => {
  const u = new URL(req.url, 'http://x'), chunks = []; for await (const c of req) chunks.push(c); const buf = Buffer.concat(chunks), tok = (req.headers.authorization || '').replace('Bearer ', '');
  const send = (s, d) => { res.writeHead(s, { 'Content-Type': 'application/json' }); res.end(JSON.stringify(d)); };
  if (u.pathname === '/test/skip') { skip += Number(u.searchParams.get('days')) * 864e5; return send(200, {}); }
  if (u.pathname === '/test/sql') { try { return send(200, (await pg.query(buf.toString())).rows); } catch (e) { return send(400, { error: e.message }); } }
  if (u.pathname === '/functions/v1/api') { try { const out = await handle(JSON.parse(buf), tok); return send(out.status || 200, out); } catch (e) { if (!(e instanceof AppError)) console.error(e); return send(e instanceof AppError ? 400 : 500, { error: e instanceof AppError ? e.message : 'server' }); } }
  if (u.pathname === '/auth/v1/token') { const b = JSON.parse(buf), id = b.refresh_token ? tokens.get(b.refresh_token) : (l => l && l.pw === b.password && l.id)(logins.get(b.email)); if (!id) return send(400, {}); const t = `x.${Buffer.from(JSON.stringify({ sub: id, r: crypto.randomUUID() })).toString('base64url')}.y`, r = crypto.randomUUID(); tokens.set(t, id); tokens.set(r, id); return send(200, { access_token: t, refresh_token: r, expires_in: 3600 }); }
  if (u.pathname === '/auth/v1/user' && req.method === 'PUT') { await auth.setPassword(tokens.get(tok), JSON.parse(buf).password); return send(200, {}); }
  if (u.pathname === '/auth/v1/logout') return send(200, {});
  if (u.pathname === '/rest/v1/pulse') return send(200, (await pg.query('select v from public.pulse')).rows.map(r => ({ v: Number(r.v) })));
  if (u.pathname.startsWith('/storage/v1/object/files/')) { files.set(u.pathname.split('/files/')[1], buf); return send(200, {}); }
  if (u.pathname.startsWith('/signed/')) { res.writeHead(200, { 'Content-Disposition': `attachment; filename="${u.searchParams.get('download')}"` }); return res.end(files.get(u.pathname.slice(8))); }
  const f = path.join(root, u.pathname === '/' ? 'index.html' : u.pathname); if (!f.startsWith(root) || !fs.existsSync(f)) return send(404, {});
  let body = fs.readFileSync(f); if (u.pathname === '/js/config.js') body = body.toString().replace(/url: 'https:[^']+'/, `url: 'http://localhost:${PORT}'`).replace('tutoringOnly: true', `tutoringOnly: ${!process.env.FULL}`);
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'text/plain', 'Cache-Control': 'no-store' }); res.end(body);
}).listen(PORT, () => console.log('ready http://localhost:' + PORT + '/'));
