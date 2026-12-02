const LEGACY_HOST = "smartprep-axom.pages.dev";
const CANONICAL_ORIGIN = "https://smartprepaxom.bronaxis.in";
const GATE_VERIFY_URL = "https://yydstdwknkgqelbxnvre.supabase.co/functions/v1/telegram-admin-gate";
const GATE_COOKIE = "__Host-smartprep_admin_gate";
const ADMIN_ROOT = "/adminbivanadmin";

function notFound() {
  return new Response("Not found", {
    status: 404,
    headers: { "cache-control": "no-store", "x-robots-tag": "noindex, nofollow" },
  });
}

export async function onRequest(context) {
  const requestUrl = new URL(context.request.url);
  const path = requestUrl.pathname;
  const lowerPath = path.toLowerCase();

  if (requestUrl.hostname === LEGACY_HOST) {
    const destination = new URL(path + requestUrl.search, CANONICAL_ORIGIN);
    return Response.redirect(destination.toString(), 301);
  }

  // Only the canonical Telegram-gated admin route is permitted.
  // Any other URL containing an admin-like path segment is a hard 404.
  const adminLike = lowerPath.split("/").some(segment =>
    segment.includes("admin") || segment === "dashboard"
  );
  const canonicalAdminPath = lowerPath === ADMIN_ROOT || lowerPath.startsWith(ADMIN_ROOT + "/");

  if (adminLike && !canonicalAdminPath) return notFound();

  if (canonicalAdminPath) {
    const cookieHeader = context.request.headers.get("cookie") || "";
    const match = cookieHeader.match(new RegExp("(?:^|;\\s*)" + GATE_COOKIE + "=([^;]+)"));
    const session = match ? decodeURIComponent(match[1]) : "";
    if (!session) return notFound();

    try {
      const verification = await fetch(GATE_VERIFY_URL, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ action: "verify", session }),
      });
      if (!verification.ok) throw new Error("Gate verification unavailable");
      const result = await verification.json();
      if (result?.ok !== true) return notFound();
    } catch {
      return new Response("Admin gate temporarily unavailable", {
        status: 503,
        headers: { "cache-control": "no-store" },
      });
    }
  }

  return context.next();
}
