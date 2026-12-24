export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/health") {
      return Response.json({
        ok: true,
        hasDB: Boolean(env.DB),
        hasMEDIA: Boolean(env.MEDIA)
      });
    }

    if (url.pathname === "/api/content") {
      try {
        if (!env.DB) {
          return Response.json({ ok: true, items: [], source: "no-db" });
        }
        const { results } = await env.DB
          .prepare("SELECT id, title, summary, image_url, sort_order FROM portfolio_items ORDER BY sort_order ASC, id DESC")
          .all();
        return Response.json({ ok: true, items: results ?? [], source: "d1" });
      } catch (err) {
        return Response.json({ ok: true, items: [], source: "fallback", error: String(err) });
      }
    }

    return env.ASSETS.fetch(request);
  }
};
