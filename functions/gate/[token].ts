const FUNCTION_URL = "https://yydstdwknkgqelbxnvre.supabase.co/functions/v1/telegram-admin-gate";
const COOKIE = "__Host-smartprep_admin_gate";

export async function onRequestGet(context: any) {
  const token = String(context.params?.token ?? "");
  if (!/^[a-f0-9]{64}$/i.test(token)) return new Response("Not found", { status: 404 });
  try {
    const response = await fetch(FUNCTION_URL, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ action: "redeem", token }),
    });
    if (!response.ok) return new Response("Not found", { status: 404, headers: { "cache-control": "no-store" } });
    const result = await response.json() as { ok?: boolean; session?: string; expires_in?: number };
    if (!result.ok || !result.session || result.expires_in !== 28800) return new Response("Not found", { status: 404, headers: { "cache-control": "no-store" } });
    return new Response(null, {
      status: 303,
      headers: {
        "location": "/adminbivanadmin",
        "set-cookie": `${COOKIE}=${result.session}; Max-Age=28800; Path=/; Secure; HttpOnly; SameSite=Strict`,
        "cache-control": "no-store, private",
        "referrer-policy": "no-referrer",
      },
    });
  } catch {
    return new Response("Temporarily unavailable", { status: 503, headers: { "cache-control": "no-store" } });
  }
}

export async function onRequest(context: any) {
  return new Response("Not found", { status: 404, headers: { "cache-control": "no-store" } });
}
