const COOKIE_NAME = "portfolio_session";

function parseCookies(header = "") {
  return Object.fromEntries(
    header
      .split(";")
      .map((p) => p.trim().split("="))
      .filter((p) => p[0])
      .map(([k, ...v]) => [k, v.join("=")])
  );
}

async function signToken(payload, secret) {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(payload));
  const b64 = btoa(String.fromCharCode(...new Uint8Array(sig)))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
  return `${payload}.${b64}`;
}

async function verifySession(request, env) {
  if (!env.SESSION_SECRET) return false;
  const cookies = parseCookies(request.headers.get("Cookie") || "");
  const token = cookies[COOKIE_NAME];
  if (!token || !token.includes(".")) return false;
  const [payload] = token.split(".");
  const expected = await signToken(payload, env.SESSION_SECRET);
  return token === expected;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const { pathname } = url;

    // 1. Health & Public Content
    if (pathname === "/api/health") {
      return Response.json({
        ok: true,
        hasDB: Boolean(env.DB),
        hasMEDIA: Boolean(env.MEDIA),
        hasAuth: Boolean(env.ADMIN_PASSWORD && env.SESSION_SECRET),
        hasAI: Boolean(env.AI_API_KEY)
      });
    }

    if (pathname === "/api/content" && request.method === "GET") {
      try {
        if (!env.DB) return Response.json({ ok: true, items: [], source: "no-db" });
        const { results } = await env.DB
          .prepare(
            "SELECT id, title, summary, image_url, sort_order FROM portfolio_items ORDER BY sort_order ASC, id DESC"
          )
          .all();
        return Response.json({ ok: true, items: results ?? [], source: "d1" });
      } catch (err) {
        return Response.json({ ok: true, items: [], source: "fallback", error: String(err) });
      }
    }

    // R2 Media Serving (so /media/... works even without PUBLIC_MEDIA_BASE_URL)
    if (pathname.startsWith("/media/") && request.method === "GET") {
      if (!env.MEDIA) return new Response("Not found", { status: 404 });
      const key = decodeURIComponent(pathname.slice("/media/".length));
      if (!key || key.includes("..")) return new Response("Bad request", { status: 400 });
      const obj = await env.MEDIA.get(key);
      if (!obj) return new Response("Not found", { status: 404 });
      const headers = new Headers();
      headers.set("Content-Type", obj.httpMetadata?.contentType || "application/octet-stream");
      headers.set("Cache-Control", "public, max-age=86400");
      return new Response(obj.body, { headers });
    }

    // 2. Admin Auth
    if (pathname === "/api/admin/login" && request.method === "POST") {
      const { password } = await request.json().catch(() => ({}));
      if (!env.ADMIN_PASSWORD || !env.SESSION_SECRET) {
        return Response.json({ ok: false, error: "Sunucu değişkenleri eksik." }, { status: 500 });
      }
      if (password !== env.ADMIN_PASSWORD) {
        return Response.json({ ok: false, error: "Şifre hatalı." }, { status: 401 });
      }
      const token = await signToken(`admin:${Date.now()}`, env.SESSION_SECRET);
      return new Response(JSON.stringify({ ok: true }), {
        headers: {
          "Content-Type": "application/json",
          "Set-Cookie": `${COOKIE_NAME}=${token}; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=604800`
        }
      });
    }

    if (pathname === "/api/admin/logout" && request.method === "POST") {
      return new Response(JSON.stringify({ ok: true }), {
        headers: {
          "Content-Type": "application/json",
          "Set-Cookie": `${COOKIE_NAME}=; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=0`
        }
      });
    }

    // Protect all remaining /api/admin/* endpoints
    if (pathname.startsWith("/api/admin/")) {
      const isAuthed = await verifySession(request, env);
      if (!isAuthed) return Response.json({ ok: false, error: "Yetkisiz." }, { status: 401 });
    }

    // 3. R2 Image Upload
    if (pathname === "/api/admin/upload" && request.method === "POST") {
      if (!env.MEDIA) return Response.json({ ok: false, error: "R2 binding eksik." }, { status: 500 });
      const form = await request.formData();
      const file = form.get("file");
      if (!file || typeof file === "string") {
        return Response.json({ ok: false, error: "Dosya bulunamadı." }, { status: 400 });
      }
      const ext = (file.name.split(".").pop() || "png").toLowerCase().replace(/[^a-z0-9]/g, "");
      const key = `portfolio/${Date.now()}-${crypto.randomUUID().slice(0, 8)}.${ext}`;
      await env.MEDIA.put(key, file.stream(), {
        httpMetadata: { contentType: file.type || "application/octet-stream" }
      });
      const base = (env.PUBLIC_MEDIA_BASE_URL || "").replace(/\/$/, "");
      return Response.json({
        ok: true,
        key,
        url: base ? `${base}/${key}` : `/media/${key}`
      });
    }

    // 4. Prompt -> JSON Patch (Preview) via Gemini
    if (pathname === "/api/admin/ai-patch" && request.method === "POST") {
      const { prompt } = await request.json().catch(() => ({}));
      if (!prompt) return Response.json({ ok: false, error: "Prompt boş olamaz." }, { status: 400 });
      if (!env.AI_API_KEY) {
        return Response.json({ ok: false, error: "AI_API_KEY tanımlı değil." }, { status: 500 });
      }

      const { results: currentItems } = await env.DB
        .prepare(
          "SELECT id, title, summary, image_url, sort_order FROM portfolio_items ORDER BY sort_order ASC, id DESC"
        )
        .all();

      const model = env.GEMINI_MODEL || "gemini-3.5-flash-lite";
      const systemInstruction =
        'Sen bir portfolyo içerik asistanısın. Mevcut D1 kayıtları ve kullanıcı prompt\'una göre sadece şu JSON formatında yanıt ver: {"ops":[{"action":"insert"|"update"|"delete","id":number|null,"title":string,"summary":string,"image_url":string,"sort_order":number}]}. Türkçe yaz.';

      const aiRes = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(env.AI_API_KEY)}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json
