const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
  "Access-Control-Expose-Headers": "X-Lovable-AIG-Run-ID",
};

const GATEWAY_URL = "https://ai.gateway.lovable.dev/v1/responses";
const MODEL = "openai/gpt-6-astra";

type Item = Record<string, unknown>;

const json = (body: unknown, status = 200, extra: HeadersInit = {}) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, ...extra, "Content-Type": "application/json" },
  });

const clip = (value: unknown, max: number) => (typeof value === "string" ? value.slice(0, max) : "");

function sanitize(list: unknown, keys: string[], limit: number): Item[] {
  if (!Array.isArray(list)) return [];
  return list.slice(0, limit).map((raw) => {
    const out: Item = {};
    for (const key of keys) out[key] = clip((raw as Item)?.[key], key === "summary" ? 240 : 120);
    return out;
  });
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);

  const apiKey = Deno.env.get("LOVABLE_API_KEY");
  if (!apiKey) return json({ error: "AI is not configured." }, 500);

  let body: Item;
  try {
    body = await req.json();
  } catch {
    return json({ error: "Invalid request." }, 400);
  }

  const query = clip(body.query, 500).trim();
  const language = body.language === "de" ? "de" : "en";
  if (query.length < 3) return json({ error: language === "de" ? "Bitte beschreiben Sie Ihren Wunsch." : "Please describe what you are looking for." }, 400);

  const guides = sanitize(body.guides, ["slug", "title", "summary"], 20);
  const articles = sanitize(body.articles, ["id", "title", "category", "summary"], 80);
  const products = sanitize(body.products, ["id", "name", "maker", "category", "region", "summary"], 200);

  const instructions = `You are the curator for BayernOriginal, an editorial guide to Bavarian makers, stories and seasonal travel.
Recommend items ONLY from the provided catalog, referencing them by their exact slug or id. Never invent items, facts, prices or availability.
Pick up to 2 guides, up to 3 stories and up to 4 products that genuinely match the visitor's request (season, region, category, kind of story or product). Fewer is fine; empty arrays are fine if nothing fits.
Write every "reason" (max 20 words) and the "summary" (max 35 words) in ${language === "de" ? "German" : "English"}, calm and confident in tone.
Reply with JSON only, no markdown: {"summary":string,"guides":[{"slug":string,"reason":string}],"articles":[{"id":string,"reason":string}],"products":[{"id":string,"reason":string}]}`;

  const input = [
    { role: "system", content: instructions },
    {
      role: "user",
      content: `Visitor request: ${query}\n\nCatalog:\n${JSON.stringify({ guides, articles, products })}`,
    },
  ];

  let upstream: Response;
  try {
    upstream = await fetch(GATEWAY_URL, {
      method: "POST",
      signal: req.signal,
      headers: { "Content-Type": "application/json", "Lovable-API-Key": apiKey, "X-Lovable-AIG-SDK": "fetch" },
      body: JSON.stringify({
        model: MODEL,
        input,
        stream: true,
        store: false,
        reasoning: { effort: "low", summary: "auto" },
        include: ["reasoning.encrypted_content"],
      }),
    });
  } catch (error) {
    if (req.signal.aborted) return new Response(null, { status: 499, headers: corsHeaders });
    console.error("gateway fetch failed", error);
    return json({ error: "The recommendation service is unavailable." }, 502);
  }

  const runId = upstream.headers.get("X-Lovable-AIG-Run-ID");
  const extra: HeadersInit = runId ? { "X-Lovable-AIG-Run-ID": runId } : {};

  if (!upstream.ok || !upstream.body) {
    const text = await upstream.text().catch(() => "");
    console.error("gateway error", upstream.status, text.slice(0, 500));
    let message = "The recommendation service is unavailable.";
    try {
      const parsed = JSON.parse(text);
      message = parsed?.error?.message || parsed?.message || message;
    } catch { /* keep default */ }
    if (upstream.status === 429) message = language === "de" ? "Zu viele Anfragen – bitte gleich erneut versuchen." : "Too many requests – please try again shortly.";
    return json({ error: message }, upstream.status, extra);
  }

  // Consume SSE and accumulate the final text.
  const reader = upstream.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let text = "";
  let streamError = "";
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    let idx;
    while ((idx = buffer.indexOf("\n")) >= 0) {
      const line = buffer.slice(0, idx).trim();
      buffer = buffer.slice(idx + 1);
      if (!line.startsWith("data:")) continue;
      const data = line.slice(5).trim();
      if (!data || data === "[DONE]") continue;
      try {
        const evt = JSON.parse(data);
        if (evt.type === "response.output_text.delta") text += evt.delta ?? "";
        else if (evt.type === "error" || evt.type === "response.failed") {
          streamError = evt.error?.message || evt.response?.error?.message || "Generation failed.";
        }
      } catch { /* ignore partial */ }
    }
  }

  if (streamError) return json({ error: streamError }, 502, extra);
  const match = text.match(/\{[\s\S]*\}/);
  if (!match) return json({ error: language === "de" ? "Keine Empfehlung erhalten." : "No recommendation was returned." }, 502, extra);

  try {
    const parsed = JSON.parse(match[0]);
    const pick = (list: unknown, key: string, max: number) =>
      Array.isArray(list)
        ? list.filter((x) => typeof x?.[key] === "string").slice(0, max).map((x) => ({ [key]: x[key], reason: clip(x.reason, 200) }))
        : [];
    return json({
      summary: clip(parsed.summary, 400),
      guides: pick(parsed.guides, "slug", 2),
      articles: pick(parsed.articles, "id", 3),
      products: pick(parsed.products, "id", 4),
    }, 200, extra);
  } catch {
    return json({ error: language === "de" ? "Die Empfehlung konnte nicht gelesen werden." : "The recommendation could not be read." }, 502, extra);
  }
});
