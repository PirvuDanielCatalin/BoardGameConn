import { NextResponse } from 'next/server';
import { getFeatureFlags, getConfiguredAppUrl } from '@/lib/config';

export const dynamic = 'force-dynamic';

export async function GET() {
  return NextResponse.json({
    ok: true,
    service: 'boardgameconn',
    time: new Date().toISOString(),
    features: getFeatureFlags(),
    appUrl: getConfiguredAppUrl() ?? null,
  });
}
