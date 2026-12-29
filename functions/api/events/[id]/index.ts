import { apiError, apiMessage, readRequestLocale } from '../../../../src/lib/api-helpers';
import { resolveViewer } from '../../../../src/lib/auth';
import { getAppUrlFromRequest } from '../../../../src/lib/config';
import {
  getEventDetail,
  getEventRecord,
  isEventOrganizer,
  type D1Database,
} from '../../../../src/lib/db';
import { cancelEventNotifications } from '../../../../src/lib/notifications';
import type { PagesContext, PagesFunction } from '../../../../src/lib/pages-env';

type EventContext = PagesContext<{ id: string }>;

import { getDatabase } from '../../../../src/lib/d1-factory';
// ...
export const onRequestGet: PagesFunction<{ id: string }> = async ({
  request,
  env,
  params,
}: EventContext) => {
  const locale = readRequestLocale(request);
  try {
    const db = getDatabase(env);
    const id = params.id;
    const { viewer } = await resolveViewer(request, env);
    const event = await getEventDetail(db, id, viewer);
    if (!event) {
      return apiError(locale, 'EVENT_NOT_FOUND', apiMessage(locale, 'api.eventNotFound'), {
        status: 404,
      });
    }
    return Response.json({ event }, { headers: { 'Cache-Control': 'no-store' } });
  } catch (error) {
    console.error('[api/events/:id] GET failed', error);
    return apiError(locale, 'SERVER_ERROR', apiMessage(locale, 'api.serverError'), { status: 500 });
  }
};

export const onRequestDelete: PagesFunction<{ id: string }> = async ({
  request,
  env,
  params,
}: EventContext) => {
  const locale = readRequestLocale(request);
  try {
    const db = getDatabase(env);
    const id = params.id;
    const record = await getEventRecord(db, id);
    if (!record) {
      return apiError(locale, 'EVENT_NOT_FOUND', apiMessage(locale, 'api.eventNotFound'), {
        status: 404,
      });
    }
    const { viewer } = await resolveViewer(request, env);
    if (!isEventOrganizer(record, viewer)) {
      return apiError(locale, 'FORBIDDEN', apiMessage(locale, 'api.forbidden'), { status: 403 });
    }
    if (record.status !== 'cancelled') {
      await cancelEventNotifications(db, env, id, getAppUrlFromRequest(request, env));
    }
    const event = await getEventDetail(db, id, viewer);
    return Response.json({ event }, { headers: { 'Cache-Control': 'no-store' } });
  } catch (error) {
    console.error('[api/events/:id] DELETE failed', error);
    return apiError(locale, 'CANCEL_FAILED', apiMessage(locale, 'api.cancelFailed'), { status: 500 });
  }
};
