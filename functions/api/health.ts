import {
  getConfiguredAppUrl,
  getClerkPublishableKey,
  getFeatureFlags,
} from '../../src/lib/config';
import type { PagesFunction } from '../../src/lib/pages-env';

export const onRequestGet: PagesFunction = async ({ env }) => {
  const features = getFeatureFlags(env);
  return Response.json(
    {
      ok: true,
      service: 'boardgameconn',
      time: new Date().toISOString(),
      features,
      // Public key only when Clerk is fully configured server-side; needed for runtime enablement.
      clerkPublishableKey: features.clerk ? (getClerkPublishableKey(env) ?? null) : null,
      appUrl: getConfiguredAppUrl(env) ?? null,
    },
    { headers: { 'Cache-Control': 'no-store' } },
  );
};
