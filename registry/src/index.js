// Read-only front for public GHCR images: i.adamite.org/adamite -> ghcr.io/adamitelinux/adamite.
// Manifests pass through here. Layers are redirected to GitHub's storage, so their
// traffic doesn't go through this Worker.
const IMAGES = { adamite: "adamitelinux/adamite" };
const error = (status, code) =>
  Response.json({ errors: [{ code, message: code }] }, { status });

export default {
  async fetch(request) {
    if (request.method !== "GET" && request.method !== "HEAD") return error(405, "UNSUPPORTED");
    const { pathname } = new URL(request.url);
    if (pathname === "/v2/" || pathname === "/v2") return Response.json({});

    const match = pathname.match(/^\/v2\/([a-z0-9-]+)\/((?:manifests|blobs)\/[\w.:-]+|tags\/list)$/);
    if (!match || !Object.hasOwn(IMAGES, match[1])) return error(404, "NAME_UNKNOWN");
    const repo = IMAGES[match[1]];

    // An anonymous token, so this can only ever read public images.
    const auth = await fetch(`https://ghcr.io/token?service=ghcr.io&scope=repository:${repo}:pull`);
    if (!auth.ok) return error(502, "UNAVAILABLE");
    const { token } = await auth.json();

    const headers = new Headers({ Authorization: `Bearer ${token}` });
    for (const name of ["Accept", "Range"]) {
      const value = request.headers.get(name);
      if (value) headers.set(name, value);
    }
    const upstream = await fetch(`https://ghcr.io/v2/${repo}/${match[2]}`, {
      method: request.method, headers, redirect: "manual",
    });
    const out = new Headers(upstream.headers);
    out.delete("WWW-Authenticate"); // Clients must not be sent to ghcr.io to log in
    return new Response(upstream.body, { status: upstream.status, headers: out });
  },
};
