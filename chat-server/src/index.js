// MaCare chat server (Cloudflare Worker). It keeps the AI key secret, limits use so the bill
// cannot run away, and passes the question to Claude with the guideline references.
// It does not store or log questions or answers.
import Anthropic from "@anthropic-ai/sdk";
import { DurableObject } from "cloudflare:workers";
import { SYSTEM, contextLine, visible, finish } from "./prompt.js";

const MAX_CHARS = 600;   // one question
const MAX_TURNS = 6;     // earlier messages sent along, so follow-up questions work
const num = (v, d) => (Number(v) > 0 ? Number(v) : d);

export default {
  async fetch(req, env, ctx) {
    const origin = req.headers.get("Origin") || "";
    const allowed = String(env.ALLOWED_ORIGINS || "").split(",").map((s) => s.trim()).filter(Boolean);
    const cors = { "Access-Control-Allow-Origin": allowed.includes(origin) ? origin : allowed[0] || "null", "Vary": "Origin" };
    const fail = (status, code) => Response.json({ error: code }, { status, headers: cors });

    if (new URL(req.url).pathname !== "/chat") return fail(404, "not_found");
    if (!allowed.includes(origin)) return fail(403, "origin");
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: { ...cors, "Access-Control-Allow-Methods": "POST", "Access-Control-Allow-Headers": "Content-Type", "Access-Control-Max-Age": "86400" } });
    if (req.method !== "POST") return fail(405, "method");
    if (env.CHAT_ON === "false") return fail(503, "off");

    const raw = await req.text();
    if (raw.length > 30000) return fail(413, "too_long");
    let body; try { body = JSON.parse(raw); } catch { return fail(400, "bad_request"); }
    const messages = cleanMessages(body && body.messages);
    if (!messages) return fail(400, "bad_request");
    const device = /^[a-z0-9-]{8,64}$/i.test(body.device || "") ? body.device : "none";

    const ip = await shortHash(req.headers.get("CF-Connecting-IP") || "none");
    const gate = await env.LIMITS.get(env.LIMITS.idFromName("all")).take(device, ip, {
      device: num(env.PER_PHONE_DAY, 15), ip: num(env.PER_NETWORK_DAY, 150), all: num(env.TOTAL_DAY, 200)
    });
    if (gate !== "ok") return fail(429, gate);

    const client = new Anthropic({ apiKey: env.ANTHROPIC_API_KEY, baseURL: env.ANTHROPIC_BASE_URL || undefined, timeout: 60_000, maxRetries: 1 });
    const { readable, writable } = new TransformStream();
    const out = writable.getWriter(), enc = new TextEncoder();
    const send = (o) => out.write(enc.encode(JSON.stringify(o) + "\n"));

    ctx.waitUntil((async () => {
      let text = "", shown = 0;
      try {
        const stream = client.beta.messages.stream({
          model: env.MODEL || "claude-opus-5-6",
          max_tokens: 4000, // a hard cost cap per answer; answers are about 120 words, and thinking counts too
          output_config: { effort: "low" },
          betas: ["server-side-fallback-2026-07-01"],
          fallbacks: "default",
          system: [
            { type: "text", text: SYSTEM, cache_control: { type: "ephemeral", ttl: "1h" } },
            { type: "text", text: contextLine(body.lang, body.stage) }
          ],
          messages
        }, { signal: req.signal });
        for await (const ev of stream) {
          if (ev.type !== "content_block_delta" || ev.delta.type !== "text_delta") continue;
          text += ev.delta.text;
          const v = visible(text);
          if (v.length > shown) { await send({ d: v.slice(shown) }); shown = v.length; }
        }
        const msg = await stream.finalMessage();
        if (msg.stop_reason === "refusal") await send({ error: "refused" });
        else if (msg.stop_reason === "max_tokens" || !visible(text).trim()) await send({ error: "failed" });
        else { const f = finish(text); await send({ done: true, alert: f.alert, sources: f.sources }); }
      } catch (e) {
        // Only the kind of failure is logged, never the question.
        console.error("chat failed", e instanceof Anthropic.APIError ? `api ${e.status}` : e && e.name);
        await send({ error: e instanceof Anthropic.RateLimitError ? "busy" : "failed" }).catch(() => {});
      } finally { await out.close().catch(() => {}); }
    })());
    return new Response(readable, { headers: { ...cors, "Content-Type": "application/x-ndjson; charset=utf-8", "Cache-Control": "no-store" } });
  }
};

export function cleanMessages(list) {
  if (!Array.isArray(list) || !list.length) return null;
  const m = list.slice(-(MAX_TURNS + 1)).map((x) => ({ role: x && x.role === "assistant" ? "assistant" : "user", content: String((x && x.content) || "").trim() }));
  while (m.length && m[0].role !== "user") m.shift();
  if (!m.length || m[m.length - 1].role !== "user") return null;
  if (m.some((x) => !x.content || x.content.length > (x.role === "user" ? MAX_CHARS : 4000))) return null;
  return m;
}

async function shortHash(s) {
  const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("macare:" + s));
  return [...new Uint8Array(b)].slice(0, 8).map((x) => x.toString(16).padStart(2, "0")).join("");
}

// Counts questions per day (Sri Lanka time). Yesterday's counts are deleted.
export class Limits extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    ctx.storage.sql.exec("CREATE TABLE IF NOT EXISTS n (day TEXT, who TEXT, c INTEGER, PRIMARY KEY (day, who))");
  }
  take(device, ip, max) {
    const sql = this.ctx.storage.sql, day = new Date(Date.now() + 19800000).toISOString().slice(0, 10);
    const count = (who) => { const r = sql.exec("SELECT c FROM n WHERE day = ? AND who = ?", day, who).toArray(); return r.length ? r[0].c : 0; };
    if (count("all") >= max.all) return "day_full";
    if (count("d:" + device) >= max.device) return "phone_limit";
    if (count("i:" + ip) >= max.ip) return "phone_limit";
    sql.exec("DELETE FROM n WHERE day <> ?", day);
    for (const who of ["all", "d:" + device, "i:" + ip]) sql.exec("INSERT INTO n VALUES (?, ?, 1) ON CONFLICT (day, who) DO UPDATE SET c = c + 1", day, who);
    return "ok";
  }
}
