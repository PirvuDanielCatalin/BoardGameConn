import type { PagesContext, PagesFunction } from '../../src/lib/pages-env';

async function serveEventShell(context: PagesContext<{ id: string }>): Promise<Response> {
  const assetUrl = new URL('/evenimente/_shell', context.request.url);
  let response: Response | null = null;
  try {
    const assets = context.env.ASSETS as
      | { fetch?: (input: RequestInfo | URL, init?: RequestInit) => Promise<Response> }
      | undefined;
    if (assets && typeof assets.fetch === 'function') {
      response = await assets.fetch(new Request(assetUrl.toString(), context.request));
    }
  } catch {
    response = null;
  }
  if (!response || !response.ok) {
    response = await context.next(new Request(assetUrl.toString(), context.request));
  }
  return response;
}

export const onRequestGet: PagesFunction<{ id: string }> = (context) => {
  if (context.params.id === 'nou') return context.next();
  return serveEventShell(context);
};
