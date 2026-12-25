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

const DEFAULT_STATE = {
  heroTitle: "Ahmet Mert Özcan",
  heroEyebrow: "PRODUCT & PROJECT MANAGEMENT · İSTANBUL",
  heroTagline:
    "LED ekran üretim hatları, NovaStar kontrol sistemleri ve yüksek kontrastlı dijital arayüzler arasında sade, kalıcı ürünler kurguluyorum.",
  bannerUrl:
    "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1920&q=85",
  grainOpacity: 0.58,
  contact: {
    phone: "",
    email: "",
    linkedin: "",
    behance: ""
  },
  pages: [
    {
      id: "page-about",
      slug: "hakkimda",
      navLabel: "Hakkımda",
      title: "Hakkımda",
      eyebrow: "PROFİL & YAKLAŞIM",
      summary:
        "Donanım mühendisliği disiplini ile editoryal arayüz tasarımını birleştiren bir ürün ve proje yöneticisi.",
      showInNav: true,
      blocks: [
        {
          heading: "Çalışma Disiplinim",
          body: "İstanbul merkezli olarak endüstriyel LED ekran üretim hatları, NovaStar video pipeline kurulumları ve B2B kontrol arayüzleri üzerine çalışıyorum."
        }
      ],
      customHtml: "",
      customJs: ""
    }
  ],
  projects: [
    {
      id: "proj-led-line",
      slug: "led-uretim-hatti-yonetimi",
      title: "LED Üretim Hattı Yönetimi",
      category: "LED & Donanım",
      year: "2025",
      role: "Ürün & Proje Müdürü",
      location: "İstanbul",
      summary: "Modüler iç ve dış mekân kabinler için 48 saatlik burn-in testi, kalite kontrol ve saha kabul standartları.",
      context: "Farklı tedarikçilerden gelen LED modül ve güç kaynaklarının saha kurulumlarında tutarsız renk ve erken arıza oranları üretmesi nedeniyle tek tip bir kabul hattına ihtiyaç duyuldu.",
      solution: "BOM doğrulama adımlarını, otomatik 48 saatlik burn-in protokolünü ve seri bazlı izlenebilirlik kayıtlarını tek operasyon akışında birleştirdim.",
      metrics: [
        { value: "-42%", label: "Saha İlk Kurulum Arızası" },
        { value: "48s", label: "Standart Burn-In Döngüsü" }
      ],
      deliverables: ["NPI Kontrol Listesi", "Burn-In Protokolü", "Kabul Raporu"],
      gallery: [
        "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80"
      ],
      blocks: [],
      customHtml: "",
      customJs: "",
      image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=80"
    }
  ],
  cvData: [
    {
      id: "cv-1",
      date: "1 HAZİRAN 2026 – DEVAM EDİYOR",
      role: "Ürün ve Proje Müdürü",
      company: "Emkotech (EmkoLED Proje Departmanı)",
      description:
        "EmkoLED Proje Departmanı’nın S&OP, CPQ, SAP entegreli ERP, tedarikçi ağı, uçtan uca proje teslimatı ve ürün yönetimi (SKU, Roadmap, NPI, P&L, GTM) süreçlerinin yönetimi.",
      city: "İSTANBUL",
      duration: "Devam Ediyor",
      scope: "S&OP, CPQ, SAP API, NPI/OEM, Landed Cost, P&L, GTM, KAM",
      narrative: [
        "Emkotech bünyesinde kurulan EmkoLED Proje Departmanı’nda; LED ekran merkezli profesyonel görüntüleme çözümlerini tek çatı altında toplayarak tekliften teslimata ve satış sonrası SLA süreçlerine uzanan tüm S&OP akışını yönetiyorum.",
        "Aynı zamanda özel projeleri 100+ SKU’luk üretime hazır standart portföye dönüştürüp Çin merkezli OEM/ODM, landed cost fiyatlama, SAP Service Layer API entegrasyonu ve GTM süreçlerini uçtan uca yürütüyorum."
      ],
      highlights: [
        "CRM Tabanlı Teklif (CPQ) Platformu: En kapsamlı projeler için dahi 15 dakikayı geçmeyen teklif hazırlama süresi ve ekipler arası ölçeklendirme.",
        "Departman İçi ERP & SAP API Entegrasyonu: SAP Service Layer API bağlantısıyla stok, sipariş, cari ve post-delivery P&L kontrolü (~120 aktif LED ekran operasyonu).",
        "Tarayıcı Tabanlı İç Araçlar & Merkezi CRM: 20+ tarayıcı tabanlı simülasyon ve tek amaçlı iç uygulamayla (vibecoding) operasyonların dijitalleştirilmesi.",
        "Tedarikçi Ağı & Taşeron Yönetimi: 100+ kalemlik komponent grubunun her biri için 5+ alternatif tedarikçi, üretim standartları, İSG ve kalite uyum denetimi.",
        "Uçtan Uca Proje Disiplini & KAM: Milestone, change request, RAID, UAT/FAT/SAT ve ıslak imzalı teslim; stratejik müşterilerde upsell/cross-sell.",
        "Proje → SKU Ürünleştirme & Segmentasyon: 100+ SKU’luk üretime hazır liste; fiyat/performans ve yüksek performans segmentasyonu.",
        "Ürün Yol Haritası & Önceliklendirme: Pazar/rakip analizi ve saha görüşmeleriyle RICE/MoSCoW tabanlı roadmap ve backlog yönetimi.",
        "PRD, Kullanıcı Hikayeleri & Erken IT Entegrasyonu: Test aşamasında iç yazılım entegrasyonlarının tamamlanıp ürünün sahaya hazır indirilmesi.",
        "NPI, OEM/ODM & Lansman Sonrası İzleme (UAT): Çin merkezli üretimlerde MOQ bazlı marj simülasyonu, numune–doküman revizyonları ve UAT takibi.",
        "Landed Cost, P&L & Ürün KPI Yönetimi: Nihai landed cost fiyatlama, donanım/yazılım RMA ayrıştırması, brüt kâr marjı ve EOL/stok eritme takibi.",
        "GTM, Sales Enablement & End-User Barter: B2B tanıtım filmleri, fuar lansmanları, battlecard eğitimleri ve kurumlarla barter/tohumlama."
      ],
      relatedSlugs: ["led-uretim-hatti-yonetimi"]
    },
    {
      id: "cv-2",
      date: "MAYIS 2025 – HAZİRAN 2026",
      role: "Art Director & Marketing Executive",
      company: "Emko Eğitim Çözümleri — Emkotech",
      description:
        "Çoklu ürün UI tasarımı, OEM yazılım entegrasyonu, EmkoLearn (LMS), baskı/matbaa, fuar operasyonu, prodüksiyon kalite onayı ve dijital pazarlama yönetimi.",
      city: "İSTANBUL",
      duration: "1+ Yıl",
      scope: "UI/OEM, LMS, Baskı & Matbaa, Fuar, Prodüksiyon, Dijital Reklam",
      narrative: [
        "Emko Eğitim Çözümleri bünyesinde farklı ürün gruplarının UI tasarımlarından EmkoLearn (LMS) platformuna, ürün mimarisinden fuar ve lansman operasyonlarına kadar tüm marka ve pazarlama akışını yönettim."
      ],
      highlights: [
        "Çoklu Ürün UI Tasarımı & OEM Entegrasyonu: Farklı ürün gruplarına özel UI tasarımlarının sıfırdan hazırlanması ve üretici yazılım ekipleriyle koordineli uygulanması.",
        "Ürün Mimarisi, İsimlendirme & Lansman Kurgusu: Ürün kategorizasyonu, isimlendirme sistemi ve etkinliklere entegre çevik ürün lansmanları.",
        "EmkoLearn (LMS) Platformu: Uçtan uca UI tasarımı, iç yazılım ekibiyle geliştirme süreci ve tüm eğitim içeriklerinin üretilmesi.",
        "Baskı Tasarımı, Son Okuma & Matbaa Yönetimi: Katalog/broşür tasarımı, baskı öncesi son okumalar, onaylar ve matbaa süreçleri.",
        "Fuar & Etkinlik Operasyonu: Stand baskı malzemeleri, ekran içi döngü videoları ve etkinlik sabahı eksiksiz saha teslimatı.",
        "Prodüksiyon & Sosyal Medya Kalite Onayı: Video ekiplerinin organizasyonu ve kurguların marka/kalite onayından geçirilmesi.",
        "Dijital Reklam Koordinasyonu & Bütçe Takibi: Kampanya koordinasyonu, lead kalitesi ve bütçe takibi.",
        "Pazarlama Ekibi & Dijital Varlıklar: Emkshop görsel standartları ve ayrı ürün/proje yapısına zemin hazırlayan iş akışları."
      ],
      relatedSlugs: []
    },
    {
      id: "cv-3",
      date: "MAYIS 2024 – MAYIS 2025",
      role: "Görsel İletişim Tasarımcısı",
      company: "Emko Eğitim Çözümleri — Emkotech",
      description:
        "Kurumsal kimliğin sıfırdan oluşturulması; Emko Smart Lock Pro, Emkotech.com ve EmkoLogin arayüz tasarımları, basılı materyaller ve video prodüksiyonu.",
      city: "İSTANBUL",
      duration: "1 Yıl",
      scope: "Kurumsal Kimlik, UI/UX, Katalog, Video, Motion",
      narrative: [
        "Emkotech markasının görsel kimliğini sıfırdan inşa ederek dijital ürün arayüzleri, basılı kataloglar ve saha/ürün video prodüksiyonlarını tek elden yürüttüm."
      ],
      highlights: [
        "Kurumsal Kimlik & Ürün/Dijital Tasarım: Kurumsal kimliğin sıfırdan oluşturulması; Emko Smart Lock Pro, Emkotech.com ve EmkoLogin görsel ve arayüz tasarımları.",
        "Baskılı Materyal & Katalog Üretimi: Kataloglar başta olmak üzere tüm basılı materyallerin tek başına tasarlanması ve üretime hazırlanması.",
        "Sosyal Medya & Video Prodüksiyonu: Sosyal medya içerik yönetimi, saha/ürün video çekimleri, motion ve grafik üretimleri."
      ],
      relatedSlugs: []
    }
  ]
};

async function ensureTable(env) {
  await env.DB.prepare(
    "CREATE TABLE IF NOT EXISTS portfolio_state (id INTEGER PRIMARY KEY CHECK (id = 1), json_data TEXT NOT NULL, updated_at TEXT DEFAULT CURRENT_TIMESTAMP)"
  ).run();
}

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

    if (pathname === "/api/state" && request.method === "GET") {
      try {
        if (!env.DB) return Response.json({ ok: true, state: DEFAULT_STATE, source: "no-db" });
        await ensureTable(env);
        const row = await env.DB.prepare("SELECT json_data FROM portfolio_state WHERE id = 1").first();
        if (row && row.json_data) {
          const parsed = JSON.parse(row.json_data);
          return Response.json({ ok: true, state: { ...DEFAULT_STATE, ...parsed }, source: "d1" });
        }
        return Response.json({ ok: true, state: DEFAULT_STATE, source: "default" });
      } catch (err) {
        return Response.json({ ok: true, state: DEFAULT_STATE, source: "fallback", error: String(err) });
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

    if (pathname === "/api/admin/me" && request.method === "GET") {
      return Response.json({ ok: true });
    }

    if (pathname === "/api/admin/state" && request.method === "POST") {
      const body = await request.json().catch(() => null);
      if (!body || typeof body !== "object") {
        return Response.json({ ok: false, error: "Geçersiz veri." }, { status: 400 });
      }
      await ensureTable(env);
      await env.DB.prepare(
        "INSERT INTO portfolio_state (id, json_data, updated_at) VALUES (1, ?, CURRENT_TIMESTAMP) ON CONFLICT(id) DO UPDATE SET json_data = excluded.json_data, updated_at = CURRENT_TIMESTAMP"
      )
        .bind(JSON.stringify(body))
        .run();
      return Response.json({ ok: true });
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

    if (pathname === "/api/admin/ai-state" && request.method === "POST") {
      const { prompt, currentState } = await request.json().catch(() => ({}));
      if (!prompt) return Response.json({ ok: false, error: "Prompt boş olamaz." }, { status: 400 });
      if (!env.AI_API_KEY) {
        return Response.json({ ok: false, error: "AI_API_KEY tanımlı değil." }, { status: 500 });
      }
      const model = env.GEMINI_MODEL || "gemini-3.5-flash-lite";
      const sys =
        "Sen bir portfolyo CMS asistanısın. Sana verilen mevcut JSON state'i kullanıcının Türkçe talimatına göre güncelle ve SADECE geçerli, tam JSON state nesnesini döndür (projects, cvData, pages, contact alanlarını koru).";
      const aiRes = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(env.AI_API_KEY)}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: sys }] },
            contents: [
              {
                role: "user",
                parts: [
                  { text: `Mevcut State: ${JSON.stringify(currentState || DEFAULT_STATE)}\n\nİstek: ${prompt}` }
                ]
              }
            ],
            generationConfig: { responseMimeType: "application/json" }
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
      const rawText = aiData.candidates?.[0]?.content?.parts?.[0]?.text || "";
      try {
        const nextState = JSON.parse(rawText);
        return Response.json({ ok: true, state: nextState });
      } catch {
        return Response.json({ ok: false, error: "Model geçerli JSON döndürmedi." }, { status: 502 });
      }
    }

    return env.ASSETS.fetch(request);
  }
};
