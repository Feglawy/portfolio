import { onRequestPost } from "../functions/api/contact.js";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/contact") {
      if (request.method !== "POST") {
        return new Response(JSON.stringify({ error: "Method not allowed." }), {
          status: 405,
          headers: { "Content-Type": "application/json", Allow: "POST" },
        });
      }
      return onRequestPost({ request, env });
    }

    // Keep unknown API paths out of the asset fetch path. Scanners commonly
    // probe paths such as /api/.git/config, which should never reach assets.
    if (url.pathname.startsWith("/api/")) {
      return new Response(JSON.stringify({ error: "Not found." }), {
        status: 404,
        headers: { "Content-Type": "application/json" },
      });
    }

    return env.ASSETS.fetch(request); // everything else is your static site
  },
};
