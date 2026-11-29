const LEGACY_HOST = "smartprep-axom.pages.dev";
const CANONICAL_ORIGIN = "https://smartprepaxom.bronaxis.in";

export async function onRequest(context) {
  const requestUrl = new URL(context.request.url);

  // Redirect only the legacy production hostname. Never redirect the
  // canonical custom domain or Cloudflare preview deployments.
  if (requestUrl.hostname === LEGACY_HOST) {
    const destination = new URL(
      requestUrl.pathname + requestUrl.search,
      CANONICAL_ORIGIN
    );
    return Response.redirect(destination.toString(), 301);
  }

  return context.next();
}
