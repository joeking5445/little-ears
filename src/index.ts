// Little Ears Worker.
// Today it does two things:
//   1. Answers /api/health, so we can tell the server is alive.
//   2. Hands every other request to the static prototype in /prototype.
// Story generation and the approval gate arrive in later pull requests.

export interface Env {
  // Serves the files in /prototype (set up in wrangler.jsonc).
  ASSETS: Fetcher;
  // Story database (set up in wrangler.jsonc). Not used by any endpoint yet.
  DB: D1Database;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === "/api/health") {
      return Response.json({ ok: true, service: "little-ears", version: "0.2.0" });
    }

    // Any other /api/ path does not exist yet.
    if (url.pathname.startsWith("/api/")) {
      return Response.json({ error: "Not found" }, { status: 404 });
    }

    return env.ASSETS.fetch(request);
  },
} satisfies ExportedHandler<Env>;
