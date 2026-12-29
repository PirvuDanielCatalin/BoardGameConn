import { apiError, apiMessage, readRequestLocale } from '../../../../src/lib/api-helpers';
import { resolveViewer } from '../../../../src/lib/auth';
import { getAppUrlFromRequest } from '../../../../src/lib/config';
import { getDatabase } from '../../../../src/lib/d1-factory';
import {
  getEventDetail,
  getEventRecord,
  isEventOrganizer,
} from '../../../../src/lib/db';
import { retryEventNotifications } from '../../../../src/lib/notifications';
import { checkRateLimit, getClientIp } from '../../../../src/lib/rate-limit';
import type { PagesContext, PagesFunction } from '../../../../src/lib/pages-env';

const NOTIFY_LIMIT = 5;
const NOTIFY_WINDOW_MS = 5 * 60 * 1000;

type EventContext = PagesContext<{ id: string }>;

export const onRequestPost: PagesFunction<{ id: string }> = async ({
  request,
  env,
  params,
}: EventContext) => {
  const locale = readRequestLocale(request);
  try {
    const db = getDatabase(env);
    const id = params.id;
    const rate = checkRateLimit(
      `notify:${id}:${getClientIp(request)}`,
      NOTIFY_LIMIT,
      NOTIFY_WINDOW_MS,
    );
    if (!rate.ok) {
      return apiError(
        locale,
        'RATE_LIMITED',
        apiMessage(locale, 'api.rateLimited', { seconds: rate.retryAfterSeconds }),
        {
          status: 429,
          retryAfter: rate.retryAfterSeconds,
          headers: { 'Retry-After': String(rate.retryAfterSeconds) },
        },
      );
    }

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
    if (record.status === 'cancelled') {
      return apiError(locale, 'EVENT_CANCELLED', apiMessage(locale, 'api.eventCancelled'), {
        status: 409,
      });
    }
    if (!record.sendInvites) {
      return apiError(locale, 'INVITES_DISABLED', apiMessage(locale, 'api.invitesDisabled'), {
        status: 409,
      });
    }

    await retryEventNotifications(db, env, id, getAppUrlFromRequest(request, env));
    const event = await getEventDetail(db, id, viewer);
    return Response.json({ event }, { headers: { 'Cache-Control': 'no-store' } });
  } catch (error) {
    console.error('[api/events/:id/notify] POST failed', error);
    return apiError(locale, 'NOTIFY_FAILED', apiMessage(locale, 'api.notifyFailed'), { status: 500 });
  }
};
