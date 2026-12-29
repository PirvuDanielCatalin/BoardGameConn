import { fetchPublicProfile } from '../../../src/lib/public-profile';
import type { PagesFunction } from '../../../src/lib/pages-env';

export const onRequestGet: PagesFunction<{ username: string }> = async ({ env, params }) => {
  const profile = await fetchPublicProfile(params.username, env);
  if (!profile) {
    return Response.json(
      { error: 'PROFILE_NOT_FOUND' },
      { status: 404, headers: { 'Cache-Control': 'no-store' } },
    );
  }
  return Response.json({ profile }, { headers: { 'Cache-Control': 'no-store' } });
};
