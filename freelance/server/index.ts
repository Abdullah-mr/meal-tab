// Supabase Edge Function "api". Set-up only: database connection, logins and web requests.
import postgres from 'npm:postgres@3.4.7';
import { makeCore, AppError } from './core.js';

const URL_ = Deno.env.get('SUPABASE_URL')!, KEY = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
const sql = postgres(Deno.env.get('SUPABASE_DB_URL')!, { prepare: false, max: 2, idle_timeout: 20 });
const H = { apikey: KEY, Authorization: `Bearer ${KEY}`, 'Content-Type': 'application/json' };
const call = async (path: string, method: string, body?: unknown, headers: Record<string, string> = H) => { const r = await fetch(URL_ + path, { method, headers, body: body ? JSON.stringify(body) : undefined }); return { ok: r.ok, status: r.status, data: await r.json().catch(() => ({})) }; };

const auth = {
  async user(token: string) { const r = await call('/auth/v1/user', 'GET', undefined, { apikey: KEY, Authorization: `Bearer ${token}` }); return r.ok ? r.data.id : null; },
  async create(email: string, password: string) { const r = await call('/auth/v1/admin/users', 'POST', { email, password, email_confirm: true }); if (r.ok) return r.data.id; if (r.status === 422 && /exist|registered/i.test(JSON.stringify(r.data))) return null; if (/weak|password/i.test(JSON.stringify(r.data))) throw new AppError('Choose a stronger password.'); throw new Error('create login: ' + r.status); },
  async remove(id: string) { await call('/auth/v1/admin/users/' + id, 'DELETE'); },
  async setPassword(id: string, password: string) { const r = await call('/auth/v1/admin/users/' + id, 'PUT', { password }); if (!r.ok) throw new Error('set password: ' + r.status); },
  async sign(id: string, name: string) { const r = await call('/storage/v1/object/sign/files/' + id, 'POST', { expiresIn: 300 }); if (!r.ok) throw new AppError('This file is not available.'); return `${URL_}/storage/v1${r.data.signedURL}&download=${encodeURIComponent(name)}`; },
};
const handle = makeCore({ auth, tx: (fn: (q: (t: string, p?: string[]) => Promise<unknown[]>) => unknown) => sql.begin((t) => fn((text, params = []) => t.unsafe(text, params))) });

const CORS = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'authorization, apikey, content-type', 'Access-Control-Allow-Methods': 'POST, OPTIONS', 'Access-Control-Max-Age': '86400' };
const send = (status: number, data: unknown) => new Response(JSON.stringify(data), { status, headers: { ...CORS, 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS });
  if (req.method !== 'POST') return send(405, { error: 'Use the app.' });
  try {
    const raw = await req.text(); if (raw.length > 100_000) return send(413, { error: 'That is too much text to send at once.' });
    let body; try { body = JSON.parse(raw.replace(/\\u0000/g, '')); } catch { return send(400, { error: 'That request is not valid.' }); }
    const out = await handle(body, (req.headers.get('authorization') || '').replace(/^Bearer\s+/i, '')); return send(out.status || 200, out);
  } catch (e) {
    if (e instanceof AppError) return send(400, { error: e.message });
    console.error(e); return send(500, { error: 'Something went wrong on the server. Try again.' });
  }
});
