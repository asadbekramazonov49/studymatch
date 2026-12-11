// Studymatch AI study assistant. Streams Claude's answer back to the browser.
// The Anthropic key lives only here, in the function's secrets (ANTHROPIC_API_KEY), never in the page.
import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import Anthropic from "npm:@anthropic-ai/sdk@1.20.0";
import { createClient } from "npm:@supabase/supabase-js@2";

const DAILY_LIMIT = 30;          // messages per student per day
const MAX_TURNS = 24;            // history sent to the model
const MAX_CHARS = 8000;          // per message
const MAX_IMAGE_B64 = 2_800_000; // ~2 MB image after base64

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
  if (!apiKey) return json(503, { error: "not_configured" });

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
  const about = [p.major && `Field of study: ${String(p.major).slice(0, 80)}`, p.goal && `Goal: ${String(p.goal).slice(0, 200)}`, p.target && `Target university: ${String(p.target).slice(0, 120)}`].filter(Boolean).join("\n");

  const client = new Anthropic({ apiKey });
  const enc = new TextEncoder();
  const send = (c: ReadableStreamDefaultController, o: unknown) => c.enqueue(enc.encode(`data: ${JSON.stringify(o)}\n\n`));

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
  return new Response(out, { headers: { ...cors, "Content-Type": "text/event-stream", "Cache-Control": "no-cache" } });
});
