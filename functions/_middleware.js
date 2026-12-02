const LEGACY_HOST = "smartprep-axom.pages.dev";
const CANONICAL_ORIGIN = "https://smartprepaxom.bronaxis.in";
const GATE_VERIFY_URL = "https://yydstdwknkgqelbxnvre.supabase.co/functions/v1/telegram-admin-gate";
const GATE_COOKIE = "__Host-smartprep_admin_gate";

export async function onRequest(context) {
  const requestUrl = new URL(context.request.url);

  if (requestUrl.hostname === LEGACY_HOST) {
    const destination = new URL(requestUrl.pathname + requestUrl.search, CANONICAL_ORIGIN);
    return Response.redirect(destination.toString(), 301);
  }

  if (requestUrl.pathname === "/adminbivanadmin" || requestUrl.pathname.startsWith("/adminbivanadmin/")) {
    const cookieHeader = context.request.headers.get("cookie") || "";
    const match = cookieHeader.match(new RegExp("(?:^|;\\s*)" + GATE_COOKIE + "=([^;]+)"));
    const session = match ? decodeURIComponent(match[1]) : "";
    if (!session) return new Response("Not found", { status: 404, headers: { "cache-control": "no-store" } });
    try {
      const verification = await fetch(GATE_VERIFY_URL, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ action: "verify", session }),
      });
      if (!verification.ok) throw new Error("Gate verification unavailable");
      const result = await verification.json();
      if (result?.ok !== true) return new Response("Not found", { status: 404, headers: { "cache-control": "no-store" } });
    } catch {
      return new Response("Admin gate temporarily unavailable", { status: 503, headers: { "cache-control": "no-store" } });
    }
  }

  return context.next();
}
