// Studymatch AI study assistant. Streams the model's answer back to the browser.
// Keys live only here, in the function's secrets, never in the page:
//   ANTHROPIC_API_KEY -> Claude (used when set)
//   GEMINI_API_KEY    -> Google Gemini (free tier; used when there is no Anthropic key)
//   GEMINI_MODEL      -> optional, overrides the Gemini model
import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import Anthropic from "npm:@anthropic-ai/sdk@1.20.0";
import { createClient } from "npm:@supabase/supabase-js@2";

const DAILY_LIMIT = 100;         // messages per student per day
const MAX_TURNS = 24;            // history sent to the model
const MAX_CHARS = 8000;          // per message
const MAX_IMAGE_B64 = 2_800_000; // ~2 MB image after base64

// The same list the Scholarships page shows, so the assistant knows about new entries without a redeploy.
const SCHOLAR_URL = "https://studymatch.website/scholarships.json";
let scholarCache = { at: 0, text: "" };
async function scholarshipList(): Promise<string> {
  if (Date.now() - scholarCache.at < 3_600_000) return scholarCache.text;
  try {
    const r = await fetch(SCHOLAR_URL, { signal: AbortSignal.timeout(4000) });
    const d = await r.json();
    const lines = d.items.map((x: Record<string, unknown>) =>
      `- ${x.name} (${x.country}; ${x.level}; age ${x.minAge}${x.maxAge ? "-" + x.maxAge : "+"}): ${x.cover}. Deadline: ${x.deadline}. ${x.url}`);
    scholarCache = { at: Date.now(), text: `Scholarship list from the Studymatch Scholarships page (updated ${d.updated}). Prefer it, give the official link, and remind the student to confirm dates there:\n${lines.join("\n")}` };
  } catch { scholarCache = { at: Date.now() - 3_300_000, text: scholarCache.text }; }
  return scholarCache.text;
}

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, "Content-Type": "application/json" } });

const SYSTEM = `You are the study assistant inside Studymatch, an app where students in Uzbekistan prepare for the SAT and IELTS, plan university applications, look for scholarships and find study partners.

Help the way a good tutor would: explain the idea, show a worked example, then check understanding. For homework or test questions, walk through the reasoning so the student can do the next one alone. For essays and personal statements, give specific feedback and suggested rewrites of their own sentences rather than writing the whole essay for them. When you are not sure about a fact that changes over time (deadlines, fees, scholarship rules, visa rules), say so and point to the official website.

Reply in the language the student writes in (Uzbek, Russian or English). Keep answers focused and readable on a phone: short paragraphs, lists where they help, plain text formulas like x^2 + 3x = 10.`;

type Msg = { role: "user" | "assistant"; text: string; image?: { type: string; data: string } };

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return json(405, { error: "method not allowed" });

  const apiKey = Deno.env.get("ANTHROPIC_API_KEY");
  const geminiKey = Deno.env.get("GEMINI_API_KEY");
  if (!apiKey && !geminiKey) return json(503, { error: "not_configured" });

  // Who is asking: the student's own session, forwarded from the page.
  const auth = req.headers.get("Authorization") || "";
  const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_ANON_KEY")!, {
    global: { headers: { Authorization: auth } },
  });
  const { data: u } = await sb.auth.getUser();
  if (!u?.user) return json(401, { error: "sign_in" });

  let body: { messages?: Msg[]; profile?: { major?: string; goal?: string; target?: string } };
  try { body = await req.json(); } catch { return json(400, { error: "bad json" }); }
  const raw = Array.isArray(body.messages) ? body.messages.slice(-MAX_TURNS) : [];
  if (!raw.length || raw[raw.length - 1].role !== "user") return json(400, { error: "no question" });

  const { data: left, error: limErr } = await sb.rpc("ai_take", { p_limit: DAILY_LIMIT });
  if (limErr) return json(500, { error: "limit check failed" });
  if (left < 0) return json(429, { error: "daily_limit", limit: DAILY_LIMIT });

  // Rebuild the conversation from plain text (and one image on the latest message), so the page can't inject other block types.
  const messages: Anthropic.Beta.BetaMessageParam[] = [];
  raw.forEach((m, i) => {
    const role = m.role === "assistant" ? "assistant" : "user";
    const text = String(m.text || "").slice(0, MAX_CHARS) || "…";
    const img = i === raw.length - 1 && m.image && /^image\/(jpeg|png|webp|gif)$/.test(m.image.type) && typeof m.image.data === "string" && m.image.data.length < MAX_IMAGE_B64 ? m.image : null;
    messages.push({
      role,
      content: img
        ? [{ type: "image", source: { type: "base64", media_type: img.type as "image/jpeg", data: img.data } }, { type: "text", text }]
        : text,
    });
  });
  if (messages[0].role !== "user") messages.shift();

  const p = body.profile || {};
  const about = [p.major && `Field of study: ${String(p.major).slice(0, 80)}`, p.goal && `Goal: ${String(p.goal).slice(0, 200)}`, p.target && `Target university: ${String(p.target).slice(0, 120)}`].concat(await scholarshipList()).filter(Boolean).join("\n");

  const enc = new TextEncoder();
  const send = (c: ReadableStreamDefaultController, o: unknown) => c.enqueue(enc.encode(`data: ${JSON.stringify(o)}\n\n`));
  const sse = (out: ReadableStream) => new Response(out, { headers: { ...cors, "Content-Type": "text/event-stream", "Cache-Control": "no-cache" } });

  if (!apiKey) return sse(gemini(geminiKey!, messages, about, left, send, req.signal));

  const client = new Anthropic({ apiKey });

  const out = new ReadableStream({
    async start(c) {
      try {
        const stream = client.beta.messages.stream({
          model: "claude-opus-5-5",
          max_tokens: 8000,
          output_config: { effort: "low" },
          // Server-side fallback: if a safety classifier declines, the API retries on a suitable model in the same call.
          betas: ["server-side-fallback-2026-07-01"],
          fallbacks: "default",
          system: [
            { type: "text", text: SYSTEM, cache_control: { type: "ephemeral" } },
            ...(about ? [{ type: "text" as const, text: `About this student:\n${about}` }] : []),
          ],
          messages,
        }, { signal: req.signal });
        stream.on("text", (t) => send(c, { t }));
        const final = await stream.finalMessage();
        if (final.stop_reason === "refusal") send(c, { refusal: true });
        send(c, { done: true, left, stop: final.stop_reason });
      } catch (e) {
        let code = "error";
        if (e instanceof Anthropic.RateLimitError) code = "busy";
        else if (e instanceof Anthropic.AuthenticationError) code = "bad_key";
        else if (e instanceof Anthropic.APIError) code = `api_${e.status}`;
        console.error("ai-tutor:", e instanceof Error ? e.message : e);
        send(c, { error: code });
      }
      c.close();
    },
  });
  return sse(out);
});

// ---- Google Gemini (REST, streamed) ----
// The "-latest" aliases follow Google's current Flash models. Flash-Lite answers fastest and has the larger free quota;
// Flash is the fallback when Lite is busy or out of quota.
const GEMINI_MODELS = Deno.env.get("GEMINI_MODEL") ? [Deno.env.get("GEMINI_MODEL")!] : ["gemini-flash-lite-latest", "gemini-flash-latest"];

function gemini(
  key: string,
  messages: Anthropic.Beta.BetaMessageParam[],
  about: string,
  left: number,
  send: (c: ReadableStreamDefaultController, o: unknown) => void,
  signal: AbortSignal,
) {
  const contents = messages.map((m) => ({
    role: m.role === "assistant" ? "model" : "user",
    parts: typeof m.content === "string"
      ? [{ text: m.content }]
      : (m.content as Array<{ type: string; text?: string; source?: { media_type: string; data: string } }>).map((b) =>
        b.type === "image" ? { inline_data: { mime_type: b.source!.media_type, data: b.source!.data } } : { text: b.text || "…" }
      ),
  }));
  const base = {
    systemInstruction: { parts: [{ text: SYSTEM + (about ? `\n\nAbout this student:\n${about}` : "") }] },
    contents,
  };
  // Thinking makes Flash models slow to start answering; tutoring answers don't need it, so ask for as little as the model allows.
  const fast = JSON.stringify({ ...base, generationConfig: { maxOutputTokens: 4096, thinkingConfig: { thinkingBudget: 0 } } });
  const plain = JSON.stringify({ ...base, generationConfig: { maxOutputTokens: 4096 } });

  return new ReadableStream({
    async start(c) {
      let code = "error";
      try {
        let r: Response | null = null;
        const call = (model: string, body: string) =>
          fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:streamGenerateContent?alt=sse`, {
            method: "POST",
            headers: { "Content-Type": "application/json", "x-goog-api-key": key },
            body,
            signal,
          });
        for (const model of GEMINI_MODELS) {
          r = await call(model, fast);
          if (r.status === 400) {
            // A model that can't turn thinking down rejects the setting; ask again without it.
            const t = await r.text();
            if (/API_KEY_INVALID|API key not valid/.test(t)) { r = new Response(t, { status: 400 }); break; }
            console.error("ai-tutor gemini: retry without thinkingConfig:", model, t.slice(0, 300));
            r = await call(model, plain);
          }
          if (r.ok || ![404, 429, 500, 503].includes(r.status)) break;
          console.error("ai-tutor gemini:", model, r.status, (await r.text()).slice(0, 300));
        }
        if (!r || !r.ok || !r.body) {
          const st = r ? r.status : 0;
          const msg = r ? (await r.text().catch(() => "")).slice(0, 300) : "";
          if (st) console.error("ai-tutor gemini:", st, msg);
          code = st === 429 || st === 503 ? "busy" : st === 403 || /API_KEY_INVALID|API key not valid/.test(msg) ? "bad_key" : `api_${st}`;
          throw new Error(code);
        }
        const rd = r.body.pipeThrough(new TextDecoderStream()).getReader();
        let buf = "", stop = "end_turn", any = false;
        for (;;) {
          const { value, done } = await rd.read();
          if (done) break;
          buf += value;
          let i;
          while ((i = buf.indexOf("\n")) >= 0) {
            const line = buf.slice(0, i).trim();
            buf = buf.slice(i + 1);
            if (!line.startsWith("data:")) continue;
            let ev;
            try { ev = JSON.parse(line.slice(5)); } catch { continue; }
            if (ev.promptFeedback?.blockReason) stop = "refusal";
            const cand = ev.candidates?.[0];
            for (const part of cand?.content?.parts || []) {
              if (part.text && !part.thought) { any = true; send(c, { t: part.text }); }
            }
            const fr = cand?.finishReason;
            if (fr === "SAFETY" || fr === "PROHIBITED_CONTENT" || fr === "BLOCKLIST") stop = "refusal";
            else if (fr === "MAX_TOKENS") stop = "max_tokens";
          }
        }
        if (stop === "refusal" && !any) send(c, { refusal: true });
        send(c, { done: true, left, stop });
      } catch (e) {
        if (!signal.aborted) {
          console.error("ai-tutor gemini:", e instanceof Error ? e.message : e);
          send(c, { error: code });
        }
      }
      c.close();
    },
  });
}
