import { fetchPublicProfile } from './public-profile';
import type { PagesContext } from './pages-env';

/** Serves the static profile shell with a meaningful HTTP status based on the Clerk profile lookup. */
export async function serveProfileShell(
  context: PagesContext<{ username: string }>,
): Promise<Response> {
  const { request, env, params } = context;
  const profile = await fetchPublicProfile(params.username, env);

  const assetUrl = new URL('/profil/_shell', request.url);
  let response: Response | null = null;
  try {
    const assets = env.ASSETS as { fetch?: (input: RequestInfo | URL, init?: RequestInit) => Promise<Response> } | undefined;
    if (assets && typeof assets.fetch === 'function') {
      response = await assets.fetch(new Request(assetUrl.toString(), request));
    }
  } catch {
    response = null;
  }
  if (!response || !response.ok) {
    response = await context.next(new Request(assetUrl.toString(), request));
  }

  const headers = new Headers(response.headers);
  headers.set('Cache-Control', 'no-store');
  return new Response(response.body, {
    status: profile ? 200 : 404,
    statusText: profile ? 'OK' : 'Not Found',
    headers,
  });
}
