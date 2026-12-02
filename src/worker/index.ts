import { Hono } from "hono";

// The Worker only handles /api/* (see run_worker_first in wrangler.jsonc).
// Pages, scripts and fonts are served as static assets without running it.
const app = new Hono<{ Bindings: Env }>();

app.get("/api/health", (c) => c.json({ ok: true, service: "footprint" }));

app.all("/api/*", (c) =>
  c.json({ error: { code: "not_found", message: "No such endpoint." } }, 404),
);

app.onError((err, c) => {
  console.error(err);
  return c.json({ error: { code: "internal", message: "Something went wrong." } }, 500);
});

export default app;
