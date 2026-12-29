import { apiMessage, readRequestLocale } from '../../../../src/lib/api-helpers';
import { getAppUrlFromRequest } from '../../../../src/lib/config';
import { getDatabase } from '../../../../src/lib/d1-factory';
import { getEventGames, getEventRecord } from '../../../../src/lib/db';
import { buildEventIcs, getLocalizedGameNames } from '../../../../src/lib/event-content';
import type { PagesContext, PagesFunction } from '../../../../src/lib/pages-env';

type EventContext = PagesContext<{ id: string }>;

export const onRequestGet: PagesFunction<{ id: string }> = async ({
  request,
  env,
  params,
}: EventContext) => {
  const locale = readRequestLocale(request);
  const db = getDatabase(env);
  const id = params.id;
  const event = await getEventRecord(db, id);
  if (!event) {
    return Response.json({ error: apiMessage(locale, 'api.eventNotFound') }, { status: 404 });
  }
  const games = getLocalizedGameNames(await getEventGames(db, id), event.locale);
  const baseUrl = getAppUrlFromRequest(request, env);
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
};
