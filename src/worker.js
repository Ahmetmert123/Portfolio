const COOKIE_NAME = "portfolio_session";

const DEFAULT_STATE = {
  heroTitle: "MERT",
  heroEyebrow: "PRODUCT & PROJECT MANAGEMENT · İSTANBUL",
  heroTagline:
    "LED ekran üretim hatları, NovaStar kontrol sistemleri ve yüksek kontrastlı dijital arayüzler arasında sade, kalıcı ürünler kurguluyorum.",
  bannerUrl:
    "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1920&q=85",
  grainOpacity: 0.58,
  projects: [
    {
      id: "proj-led-line",
      slug: "led-uretim-hatti-yonetimi",
      title: "LED Üretim Hattı Yönetimi",
      category: "LED & Donanım",
      year: "2025",
      role: "Ürün & Proje Yöneticisi",
      location: "İstanbul",
      summary:
        "Modüler iç ve dış mekân kabinler için 48 saatlik burn-in testi, kalite kontrol ve saha kabul standartları.",
      context:
        "Farklı tedarikçilerden gelen LED modül ve güç kaynaklarının saha kurulumlarında tutarsız renk ve erken arıza oranları üretmesi nedeniyle tek tip bir kabul hattına ihtiyaç duyuldu.",
      solution:
        "BOM doğrulama adımlarını, otomatik 48 saatlik burn-in protokolünü ve seri bazlı izlenebilirlik kayıtlarını tek operasyon akışında birleştirdim.",
      metrics: [
        { value: "-42%", label: "Saha İlk Kurulum Arızası" },
        { value: "48s", label: "Standart Burn-In Döngüsü" }
      ],
      deliverables: ["NPI Kontrol Listesi", "Burn-In Protokolü", "Kabul Raporu"],
      gallery: [
        "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80"
      ],
      image:
        "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=80"
    },
    {
      id: "proj-novastar",
      slug: "novastar-kontrol-video-pipeline",
      title: "NovaStar Kontrol & Video Pipeline",
      category: "LED & Donanım",
      year: "2025",
      role: "Teknik Proje Lideri",
      location: "İstanbul",
      summary:
        "Alıcı kart firmware eşitleme, renk kalibrasyonu ve yüksek çözünürlüklü çoklu sahne senkronizasyonu.",
      context:
        "Büyük ölçekli sahne ve mimari projelerde farklı parti kartların yan yana gelmesi gri tonlarda kayma ve frame yırtılması oluşturuyordu.",
      solution:
        "Kalibrasyon profillerini merkezi şablonlara bağlayan ve devreye alma süresini kısaltan standart bir pipeline kurguladım.",
      metrics: [
        { value: "3.2x", label: "Daha Hızlı Devreye Alma" },
        { value: "ΔE < 1.5", label: "Panel Renk Tutarlılığı" }
      ],
      deliverables: ["Firmware Matrisi", "Kalibrasyon Rehberi", "Sahne Şablonu"],
      gallery: [
        "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80"
      ],
      image:
        "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80"
    },
    {
      id: "proj-b2b-ui",
      slug: "b2b-kontrol-paneli-arayuzu",
      title: "B2B Kontrol Paneli Arayüzü",
      category: "UI/UX & Tasarım",
      year: "2024",
      role: "Lead UI/UX Tasarımcısı",
      location: "İstanbul",
      summary:
        "Operatörler için koyu monokrom arayüz, gerçek zamanlı durum izleme ve erişilebilir bileşen mimarisi.",
      context:
        "Kontrol odalarında uzun vardiyalarda çalışan ekiplerin kritik alarmları yoğun tablolarda gözden kaçırması en büyük riskti.",
      solution:
        "Önceliklendirilmiş durum katmanları, klavye odaklı kısayollar ve tek bakışta okunabilen kart hiyerarşisi tasarladım.",
      metrics: [
        { value: "-54%", label: "Alarm Müdahale Süresi" },
        { value: "98%", label: "Operatör Benimseme" }
      ],
      deliverables: ["Design System", "Operatör Prototipi", "Erişilebilirlik Kılavuzu"],
      gallery: [
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80"
      ],
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80"
    },
    {
      id: "proj-editorial",
      slug: "monokrom-lansman-kampanya",
      title: "Monokrom Lansman & Kampanya",
      category: "Pazarlama & Prodüksiyon",
      year: "2024",
      role: "Sanat Yönetmeni",
      location: "İstanbul",
      summary:
        "Siyah-beyaz ürün lansmanı, fuar sahne dili, teknik katalog ve yüksek kontrastlı film prodüksiyonu.",
      context:
        "Donanım odaklı ürünlerin kalabalık fuar alanlarında gürültülü grafikler yerine net bir mühendislik kimliğiyle ayrışması hedeflendi.",
      solution:
        "Monokrom fotoğraf dili, tipografik poster serisi ve canlı demo akışıyla bütüncül bir lansman paketi hazırladım.",
      metrics: [
        { value: "2.4x", label: "Nitelikli Fuar Talebi" },
        { value: "14", label: "Lansman Materyali" }
      ],
      deliverables: ["Lansman Filmi", "Teknik Katalog", "Stand Yönlendirmesi"],
      gallery: [
        "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80"
      ],
      image:
        "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80"
    },
    {
      id: "proj-design-sys",
      slug: "mobil-web-tasarim-sistemi",
      title: "Mobil & Web Tasarım Sistemi",
      category: "UI/UX & Tasarım",
      year: "2023",
      role: "Design Systems Lead",
      location: "İstanbul",
      summary:
        "Plus Jakarta Sans tipografi skalası, 1px ayırıcılar ve oval kart kurallarıyla birleştirilmiş token sistemi.",
      context:
        "Farklı ekiplerin ürettiği ekranlarda tutarsız boşluk ve buton varyantları geliştirme hızını yavaşlatıyordu.",
      solution:
        "Semantic renk/yüzey tokenları ve dokümante edilmiş bileşen kurallarıyla tek kaynak oluşturduk.",
      metrics: [
        { value: "36", label: "Yeniden Kullanılabilir Bileşen" },
        { value: "-38%", label: "UI Teslim Süresi" }
      ],
      deliverables: ["Token Seti", "Bileşen Kütüphanesi", "Handoff Rehberi"],
      gallery: [
        "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80"
      ],
      image:
        "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80"
    },
    {
      id: "proj-brand-id",
      slug: "marka-kimligi-editoryal-sistem",
      title: "Marka Kimliği & Editoryal Sistem",
      category: "Pazarlama & Prodüksiyon",
      year: "2022",
      role: "Marka & İçerik Yöneticisi",
      location: "İstanbul",
      summary:
        "Kurumsal sunum şablonları, ambalaj kılavuzları ve saha kurulum dokümantasyon seti.",
      context:
        "Teklif, sunum ve kurulum belgelerinin dağınık formatları kurumsal algıyı zayıflatıyordu.",
      solution:
        "Modüler ızgara ve standart tipografi şablonlarıyla tüm dış iletişimi hizaladım.",
      metrics: [
        { value: "100%", label: "Belge Standardizasyonu" },
        { value: "3x", label: "Teklif Hazırlama Hızı" }
      ],
      deliverables: ["Kimlik Rehberi", "Sunum Seti", "Ambalaj Şablonu"],
      gallery: [
        "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80"
      ],
      image:
        "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80"
    }
  ],
  cvData: [
    {
      id: "cv-1",
      date: "2024 – GÜNÜMÜZ",
      role: "Ürün & Proje Yöneticisi",
      company: "LED Ekran & Donanım Teknolojileri",
      description:
        "Endüstriyel LED ekran üretim süreçleri, kontrol elektroniği standardizasyonu ve saha teslimat mimarisi.",
      city: "İSTANBUL",
      duration: "2+ Yıl",
      scope: "NPI, QA, Video Pipeline",
      narrative: [
        "Üretim hattı ile saha mühendisliği arasındaki geri bildirim döngüsünü kısaltarak kabin teslimat kalitesini standartlaştırdım. Özellikle çoklu kabin projelerinde renk tutarlılığı ve devreye alma sürelerini ölçülebilir KPI'lara bağladım.",
        "Tedarikçi denetimlerinden son kullanıcı eğitimine kadar tüm aşamalarda tek bir teknik dokümantasyon dili oturttum."
      ],
      highlights: [
        "48 saatlik burn-in ve kabul protokolünü zorunlu hat standardına dönüştürdüm.",
        "NovaStar alıcı kart ve kalibrasyon profilleri için tekrarlanabilir şablonlar oluşturdum."
      ],
      relatedSlugs: ["led-uretim-hatti-yonetimi", "novastar-kontrol-video-pipeline"]
    },
    {
      id: "cv-2",
      date: "2022 – 2024",
      role: "Pazarlama Yöneticisi & Sanat Yönetmeni",
      company: "B2B Teknoloji & Endüstriyel Ürünler",
      description:
        "Ürün konumlandırma, monokrom görsel dil, lansman prodüksiyonları ve fuar deneyimi yönetimi.",
      city: "İSTANBUL",
      duration: "2 Yıl",
      scope: "Kimlik, Lansman, Fuar",
      narrative: [
        "Teknik karmaşıklığı yüksek donanım ürünlerini sade, editoryal bir anlatıyla konumlandırdım. Fuar standlarından dijital kataloglara kadar tüm temas noktalarında yüksek kontrastlı monokrom çizgiyi korudum.",
        "Satış ve mühendislik ekiplerinin ortaklaşa kullanabildiği modüler lansman kitleri ürettim."
      ],
      highlights: [
        "Uluslararası fuarlarda demo akışı ve görsel kimlik bütünlüğünü yönettim.",
        "Katalog, sunum ve ürün föylerini tek tip tipografik sisteme taşıdım."
      ],
      relatedSlugs: ["monokrom-lansman-kampanya", "marka-kimligi-editoryal-sistem"]
    },
    {
      id: "cv-3",
      date: "2020 – 2022",
      role: "UI/UX Tasarımcısı",
      company: "Dijital Ürün & Arayüz Stüdyoları",
      description:
        "Web ve donanım kontrol panelleri için tasarım sistemleri, etkileşim akışları ve prototipleme.",
      city: "İSTANBUL",
      duration: "2 Yıl",
      scope: "Design System, UX, Web",
      narrative: [
        "Operatör odaklı kontrol panelleri ve kurumsal web ürünleri için ölçeklenebilir arayüz mimarileri kurguladım. Karmaşık durum verilerini sade bileşenlerle anlaşılır hale getirdim.",
        "Tasarım ve geliştirme ekipleri arasında token tabanlı bir handoff akışı yerleşikleştirdim."
      ],
      highlights: [
        "Koyu tema kontrol panelinde kritik uyarı görünürlüğünü artırdım.",
        "Mobil ve masaüstü için ortak bileşen kütüphanesi oluşturdum."
      ],
      relatedSlugs: ["b2b-kontrol-paneli-arayuzu", "mobil-web-tasarim-sistemi"]
    }
  ]
};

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

async function ensureStateTable(db) {
  await db
    .prepare(
      `CREATE TABLE IF NOT EXISTS portfolio_state (
        id INTEGER PRIMARY KEY CHECK (id = 1),
        data TEXT NOT NULL,
        updated_at TEXT DEFAULT CURRENT_TIMESTAMP
      )`
    )
    .run();
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const { pathname } = url;

    // 1. Health Check
    if (pathname === "/api/health") {
      return Response.json({
        ok: true,
        hasDB: Boolean(env.DB),
        hasMEDIA: Boolean(env.MEDIA),
        hasAuth: Boolean(env.ADMIN_PASSWORD && env.SESSION_SECRET),
        hasAI: Boolean(env.AI_API_KEY)
      });
    }

    // 2. Public Portfolio State (D1 + Fallback)
    if (pathname === "/api/state" && request.method === "GET") {
      if (!env.DB) {
        return Response.json({ ok: true, state: DEFAULT_STATE, source: "default" });
      }
      try {
        await ensureStateTable(env.DB);
        const row = await env.DB.prepare("SELECT data FROM portfolio_state WHERE id = 1").first();
        if (!row || !row.data) {
          return Response.json({ ok: true, state: DEFAULT_STATE, source: "seed" });
        }
        const parsed = JSON.parse(row.data);
        return Response.json({ ok: true, state: parsed, source: "d1" });
      } catch (err) {
        return Response.json({ ok: true, state: DEFAULT_STATE, source: "fallback", error: String(err) });
      }
    }

    // 3. R2 Media Serving (/media/*)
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

    // 4. Admin Auth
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

    if (pathname === "/api/admin/me" && request.method === "GET") {
      return Response.json({ ok: true });
    }

    // 5. Save Full State to D1
    if (pathname === "/api/admin/state" && request.method === "POST") {
      if (!env.DB) return Response.json({ ok: false, error: "D1 binding eksik." }, { status: 500 });
      const nextState = await request.json().catch(() => null);
      if (!nextState || typeof nextState !== "object") {
        return Response.json({ ok: false, error: "Geçersiz veri." }, { status: 400 });
      }
      await ensureStateTable(env.DB);
      await env.DB.prepare(
        `INSERT INTO portfolio_state (id, data, updated_at)
         VALUES (1, ?, CURRENT_TIMESTAMP)
         ON CONFLICT(id) DO UPDATE SET data = excluded.data, updated_at = CURRENT_TIMESTAMP`
      )
        .bind(JSON.stringify(nextState))
        .run();
      return Response.json({ ok: true });
    }

    // 6. R2 Image Upload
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

    // 7. AI Full State Update via Gemini
    if (pathname === "/api/admin/ai-state" && request.method === "POST") {
      const { prompt, currentState } = await request.json().catch(() => ({}));
      if (!prompt) return Response.json({ ok: false, error: "Prompt boş olamaz." }, { status: 400 });
      if (!env.AI_API_KEY) {
        return Response.json({ ok: false, error: "AI_API_KEY tanımlı değil." }, { status: 500 });
      }

      const model = env.GEMINI_MODEL || "gemini-3.5-flash-lite";
      const systemInstruction =
        "Sen bir portfolyo içerik asistanısın. Kullanıcının mevcut JSON state'ini (heroTitle, heroEyebrow, heroTagline, bannerUrl, grainOpacity, projects, cvData) al ve isteğe göre güncelleyerek SADECE geçerli ve eksiksiz JSON state objesini döndür. Başka metin yazma.";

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
                  {
                    text: `Mevcut state:\n${JSON.stringify(currentState || DEFAULT_STATE)}\n\nİstek: ${prompt}`
                  }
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

      const rawText = aiData.candidates?.[0]?.content?.parts?.[0]?.text || "";
      try {
        const updated = JSON.parse(rawText);
        return Response.json({ ok: true, state: updated });
      } catch {
        return Response.json(
          { ok: false, error: "Model geçerli JSON döndürmedi.", raw: rawText },
          { status: 502 }
        );
      }
    }

    return env.ASSETS.fetch(request);
  }
};
