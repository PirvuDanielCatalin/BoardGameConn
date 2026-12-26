import { apiMessage, readRequestLocale } from '@/lib/api-helpers';
import { getAppUrlFromRequest } from '@/lib/config';
import { getEventGames, getEventRecord } from '@/lib/db';
import { buildEventIcs, getLocalizedGameNames } from '@/lib/event-content';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(request: Request, context: RouteContext) {
  const locale = readRequestLocale(request);
  const { id } = await context.params;
  const event = getEventRecord(id);
  if (!event) {
    return Response.json({ error: apiMessage(locale, 'api.eventNotFound') }, { status: 404 });
  }
  const games = getLocalizedGameNames(getEventGames(id), event.locale);
  const baseUrl = getAppUrlFromRequest(request);
  const cancelled = event.status === 'cancelled';
  const ics = buildEventIcs(event, games, baseUrl, {
    variant: cancelled ? 'cancel' : 'invite',
  });
  const filename = cancelled ? 'boardgameconn-cancelled.ics' : 'boardgameconn.ics';
  return new Response(ics, {
    status: 200,
    headers: {
      'Content-Type': 'text/calendar; charset=utf-8',
      'Content-Disposition': `attachment; filename="${filename}"`,
      'Cache-Control': 'no-store',
    },
  });
}
