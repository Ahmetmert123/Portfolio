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

const DEFAULT_SETTINGS = {
  brand_title: "MERT / ARCHIVE",
  eyebrow: "Product & Project Management · Visual Direction",
  hero_title: "Sade, keskin ve kalıcı iz bırakan işler.",
  hero_lead: "Donanım odaklı LED ekran üretim süreçleri, kontrol sistemleri ve editoryal arayüzler arasında kurulan seçili arşiv.",
  left_image_url: "/media/portfolio/1798149957566-5499d332.png",
  right_image_url: "/media/portfolio/1798149957566-5499d332.png",
  grain_opacity: 0.55,
  contrast_level: 1.18,
  footer_left: "İSTANBUL"
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const { pathname } = url;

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
        if (!env.DB) {
          return Response.json({ ok: true, items: [], settings: DEFAULT_SETTINGS, source: "no-db" });
        }
        const { results: items } = await env.DB
          .prepare(
            "SELECT id, title, summary, image_url, sort_order FROM portfolio_items ORDER BY sort_order ASC, id DESC"
          )
          .all();

        let settings = DEFAULT_SETTINGS;
        try {
          const row = await env.DB.prepare("SELECT * FROM site_settings WHERE id = 1").first();
          if (row) settings = { ...DEFAULT_SETTINGS, ...row };
        } catch {
          // site_settings henüz oluşturulmadıysa varsayılanlarla devam et
        }

        return Response.json({ ok: true, items: items ?? [], settings, source: "d1" });
      } catch (err) {
        return Response.json({ ok: true, items: [], settings: DEFAULT_SETTINGS, source: "fallback", error: String(err) });
      }
    }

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

    if (pathname.startsWith("/api/admin/")) {
      const isAuthed = await verifySession(request, env);
      if (!isAuthed) return Response.json({ ok: false, error: "Yetkisiz." }, { status: 401 });
    }

    if (pathname === "/api/admin/settings" && request.method === "GET") {
      const row = await env.DB.prepare("SELECT * FROM site_settings WHERE id = 1").first().catch(() => null);
      return Response.json({ ok: true, settings: { ...DEFAULT_SETTINGS, ...(row || {}) } });
    }

    if (pathname === "/api/admin/settings" && request.method === "POST") {
      const body = await request.json().catch(() => ({}));
      const s = { ...DEFAULT_SETTINGS, ...body };
      await env.DB.prepare(`
        INSERT INTO site_settings (
          id, brand_title, eyebrow, hero_title, hero_lead,
          left_image_url, right_image_url, grain_opacity, contrast_level, footer_left, updated_at
        ) VALUES (1, ?, ?, ?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP)
        ON CONFLICT(id) DO UPDATE SET
          brand_title = excluded.brand_title,
          eyebrow = excluded.eyebrow,
          hero_title = excluded.hero_title,
          hero_lead = excluded.hero_lead,
          left_image_url = excluded.left_image_url,
          right_image_url = excluded.right_image_url,
          grain_opacity = excluded.grain_opacity,
          contrast_level = excluded.contrast_level,
          footer_left = excluded.footer_left,
          updated_at = CURRENT_TIMESTAMP
      `).bind(
        s.brand_title,
        s.eyebrow,
        s.hero_title,
        s.hero_lead,
        s.left_image_url,
        s.right_image_url,
        Number(s.grain_opacity ?? 0.55),
        Number(s.contrast_level ?? 1.18),
        s.footer_left
      ).run();
      return Response.json({ ok: true, settings: s });
    }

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
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: systemInstruction }] },
            contents: [
              {
                role: "user",
                parts: [
                  { text: `Mevcut kayıtlar: ${JSON.stringify(currentItems)}\n\nİstek: ${prompt}` }
                ]
              }
            ],
            generationConfig: {
              responseMimeType: "application/json"
            }
          })
        }
      );

      const aiData = await aiRes.json();
      if (!aiRes.ok) {
        return Response.json(
          { ok: false, error: aiData.error?.message || "Gemini isteği başarısız." },
          { status: 502 }
        );
      }

      const rawText = aiData.candidates?.[0]?.content?.parts?.[0]?.text || '{"ops":[]}';
      let patch;
      try {
        patch = JSON.parse(rawText);
      } catch {
        return Response.json(
          { ok: false, error: "Model geçerli JSON döndürmedi.", raw: rawText },
          { status: 502 }
        );
      }

      return Response.json({ ok: true, patch });
    }

    if (pathname === "/api/admin/apply" && request.method === "POST") {
      const { ops } = await request.json().catch(() => ({}));
      if (!Array.isArray(ops)) {
        return Response.json({ ok: false, error: "Geçersiz ops dizisi." }, { status: 400 });
      }

      for (const op of ops) {
        if (op.action === "insert") {
          await env.DB.prepare(
            "INSERT INTO portfolio_items (title, summary, image_url, sort_order) VALUES (?, ?, ?, ?)"
          )
            .bind(op.title || "Yeni Proje", op.summary || "", op.image_url || "", Number(op.sort_order || 0))
            .run();
        } else if (op.action === "update" && op.id) {
          await env.DB.prepare(
            "UPDATE portfolio_items SET title = ?, summary = ?, image_url = ?, sort_order = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?"
          )
            .bind(op.title || "", op.summary || "", op.image_url || "", Number(op.sort_order || 0), op.id)
            .run();
        } else if (op.action === "delete" && op.id) {
          await env.DB.prepare("DELETE FROM portfolio_items WHERE id = ?").bind(op.id).run();
        }
      }
      return Response.json({ ok: true });
    }

    return env.ASSETS.fetch(request);
  }
};
