// Little Ears Worker.
// Today it does three things:
//   1. Answers /api/health (open to everyone), so we can tell the server is alive.
//   2. Requires the shared passcode for every other /api/ path.
//   3. Hands every other request to the static prototype in /prototype.
// Story storage, generation and the approval gate arrive in later pull requests.

import { isAuthorized } from "./auth";

export interface Env {
  // Serves the files in /prototype (set up in wrangler.jsonc).
  ASSETS: Fetcher;
  // Shared passcode for the private API. A secret set in Cloudflare, never in the repo.
  APP_PASSCODE?: string;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === "/api/health") {
      return Response.json({ ok: true, service: "little-ears", version: "0.2.0" });
    }

    if (url.pathname.startsWith("/api/")) {
      // Everything under /api/ except /api/health needs the shared passcode.
      if (!isAuthorized(request.headers.get("x-passcode"), env.APP_PASSCODE)) {
        return Response.json({ error: "Unauthorized" }, { status: 401 });
      }
      // No private endpoints exist yet; they arrive in later pull requests.
      return Response.json({ error: "Not found" }, { status: 404 });
    }

    return env.ASSETS.fetch(request);
  },
} satisfies ExportedHandler<Env>;
