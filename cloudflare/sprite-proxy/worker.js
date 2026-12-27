const ALLOWED_ORIGINS = new Set([
  "https://matibh.github.io",
  "http://localhost:4173",
  "http://127.0.0.1:4173"
]);

function corsHeaders(origin) {
  const allowed = ALLOWED_ORIGINS.has(origin) ? origin : "https://matibh.github.io";
  return {
    "Access-Control-Allow-Origin": allowed,
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Idempotency-Key",
    "Access-Control-Expose-Headers": "Retry-After, X-Request-Id",
    "Vary": "Origin"
  };
}

function json(data, status, origin) {
  return new Response(JSON.stringify(data), {
    status: status || 200,
    headers: { "Content-Type": "application/json; charset=utf-8", ...corsHeaders(origin) }
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const origin = request.headers.get("Origin") || "";
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: corsHeaders(origin) });
    if (origin && !ALLOWED_ORIGINS.has(origin)) return json({ ok: false, message: "Origin not allowed." }, 403, origin);

    if (url.pathname === "/health" && request.method === "GET") {
      return json({ ok: true, providers: { spriteai: Boolean(env.SPRITEAI_API_KEY), spritefusion: Boolean(env.SPRITE_FUSION_API_KEY) } }, 200, origin);
    }

    if (url.pathname === "/media" && request.method === "GET") {
      const raw = url.searchParams.get("url");
      if (!raw) return json({ error: "Missing url parameter." }, 400, origin);
      let target;
      try { target = new URL(raw); } catch (_) { return json({ error: "Invalid URL." }, 400, origin); }
      const host = target.hostname.toLowerCase();
      const trusted = target.protocol === "https:" &&
        (host === "spriteai.io" || host.endsWith(".spriteai.io") || host === "spritefusion.com" || host.endsWith(".spritefusion.com"));
      if (!trusted) return json({ error: "Media host not allowed." }, 403, origin);
      const upstream = await fetch(target.toString(), { method: "GET", redirect: "follow" });
      const finalUrl = new URL(upstream.url || target.toString());
      const finalHost = finalUrl.hostname.toLowerCase();
      const finalTrusted = finalUrl.protocol === "https:" && (finalHost === "spriteai.io" || finalHost.endsWith(".spriteai.io") || finalHost === "spritefusion.com" || finalHost.endsWith(".spritefusion.com"));
      if (!finalTrusted) return json({ error: "Media redirect host not allowed." }, 403, origin);
      if (!upstream.ok) return json({ error: "Media download failed.", status: upstream.status }, upstream.status, origin);
      const headers = new Headers(upstream.headers);
      for (const [key, value] of Object.entries(corsHeaders(origin))) headers.set(key, value);
      headers.set("Cache-Control", "private, max-age=300");
      return new Response(upstream.body, { status: upstream.status, headers });
    }

    let provider, upstreamUrl, apiKey;
    if (url.pathname.startsWith("/spriteai/")) {
      provider = "spriteai"; apiKey = env.SPRITEAI_API_KEY;
      upstreamUrl = "https://spriteai.io" + url.pathname.slice("/spriteai".length) + url.search;
    } else if (url.pathname.startsWith("/spritefusion/")) {
      provider = "spritefusion"; apiKey = env.SPRITE_FUSION_API_KEY;
      upstreamUrl = "https://www.spritefusion.com/api/v1" + url.pathname.slice("/spritefusion".length) + url.search;
    } else return json({ error: "Unknown route." }, 404, origin);

    if (!apiKey) return json({ error: provider + " API key is not configured as a Worker secret." }, 503, origin);
    if (!["GET", "POST"].includes(request.method)) return json({ error: "Method not allowed." }, 405, origin);

    const headers = new Headers({ "Authorization": "Bearer " + apiKey, "Accept": request.headers.get("Accept") || "application/json" });
    const contentType = request.headers.get("Content-Type");
    if (contentType) headers.set("Content-Type", contentType);
    const idempotency = request.headers.get("Idempotency-Key");
    if (idempotency) headers.set("Idempotency-Key", idempotency);

    let upstream;
    try {
      upstream = await fetch(upstreamUrl, { method: request.method, headers, body: request.method === "GET" ? undefined : request.body, redirect: "follow" });
    } catch (_) { return json({ error: "Could not reach the upstream provider." }, 502, origin); }

    const responseHeaders = new Headers(upstream.headers);
    for (const [key, value] of Object.entries(corsHeaders(origin))) responseHeaders.set(key, value);
    if ((responseHeaders.get("Content-Type") || "").includes("text/event-stream")) {
      responseHeaders.set("Cache-Control", "no-cache, no-transform");
      responseHeaders.set("X-Accel-Buffering", "no");
    }
    return new Response(upstream.body, { status: upstream.status, statusText: upstream.statusText, headers: responseHeaders });
  }
};
