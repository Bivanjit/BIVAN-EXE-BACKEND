const FUNCTION_URL = "https://yydstdwknkgqelbxnvre.supabase.co/functions/v1/telegram-admin-gate";
const COOKIE = "__Host-smartprep_admin_gate";

function page(token: string) {
  const safeToken = token.replace(/[^a-f0-9]/gi, "");
  return new Response(`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow"><title>SmartPrep Axom · Admin verification</title>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#111827;color:#111827;font:16px system-ui,sans-serif}.card{background:white;border-radius:20px;padding:32px;max-width:420px;width:calc(100% - 64px);box-shadow:0 20px 60px #0005}h1{font-size:24px;margin:0 0 12px}p{color:#596273;line-height:1.6}button{width:100%;border:0;border-radius:10px;padding:14px;background:#5145df;color:white;font-weight:700;font-size:16px;cursor:pointer}button:disabled{opacity:.6}</style></head>
<body><main class="card"><h1>SmartPrep Axom Admin</h1><p>Your Telegram identity has been verified. Press below to complete your one-time sign-in. This link can only be used once.</p>
<form method="post"><input type="hidden" name="token" value="${safeToken}"><button type="submit">Enter Admin Console</button></form></main></body></html>`, {
    status: 200,
    headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store, private", "x-robots-tag": "noindex, nofollow", "referrer-policy": "no-referrer" },
  });
}

async function redeem(token: string) {
  if (!/^[a-f0-9]{64}$/i.test(token)) return new Response("Not found", { status: 404, headers: { "cache-control": "no-store" } });
  try {
    const response = await fetch(FUNCTION_URL, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ action: "redeem", token }),
    });
    if (!response.ok) return new Response("This sign-in link has expired or was already used. Return to Telegram and request a new link.", { status: 410, headers: { "cache-control": "no-store" } });
    const result = await response.json() as { ok?: boolean; session?: string; expires_in?: number };
    if (!result.ok || !result.session || result.expires_in !== 28800) return new Response("This sign-in link has expired or was already used. Return to Telegram and request a new link.", { status: 410, headers: { "cache-control": "no-store" } });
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

export async function onRequestGet(context: any) {
  const token = String(context.params?.token ?? "");
  if (!/^[a-f0-9]{64}$/i.test(token)) return new Response("Not found", { status: 404 });
  return page(token);
}

export async function onRequestPost(context: any) {
  const form = await context.request.formData();
  const token = String(form.get("token") ?? "");
  const routeToken = String(context.params?.token ?? "");
  if (!routeToken || token !== routeToken) return new Response("Not found", { status: 404 });
  return redeem(token);
}

export async function onRequest(context: any) {
  return new Response("Not found", { status: 404, headers: { "cache-control": "no-store" } });
}
