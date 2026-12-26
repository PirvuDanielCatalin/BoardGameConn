import { apiError, apiMessage, readRequestLocale } from '@/lib/api-helpers';
import { resolveViewer } from '@/lib/auth';
import { getAppUrlFromRequest } from '@/lib/config';
import { getEventDetail, getEventRecord, isEventOrganizer } from '@/lib/db';
import { retryEventNotifications } from '@/lib/notifications';
import { checkRateLimit, getClientIp } from '@/lib/rate-limit';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const NOTIFY_LIMIT = 5;
const NOTIFY_WINDOW_MS = 5 * 60 * 1000;

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function POST(request: Request, context: RouteContext) {
  const locale = readRequestLocale(request);
  try {
    const { id } = await context.params;
    const rate = checkRateLimit(`notify:${id}:${getClientIp(request)}`, NOTIFY_LIMIT, NOTIFY_WINDOW_MS);
    if (!rate.ok) {
      return apiError(locale, 'RATE_LIMITED', apiMessage(locale, 'api.rateLimited', { seconds: rate.retryAfterSeconds }), {
        status: 429,
        retryAfter: rate.retryAfterSeconds,
        headers: { 'Retry-After': String(rate.retryAfterSeconds) },
      });
    }

    const record = getEventRecord(id);
    if (!record) {
      return apiError(locale, 'EVENT_NOT_FOUND', apiMessage(locale, 'api.eventNotFound'), { status: 404 });
    }
    const { viewer } = await resolveViewer(request);
    if (!isEventOrganizer(record, viewer)) {
      return apiError(locale, 'FORBIDDEN', apiMessage(locale, 'api.forbidden'), { status: 403 });
    }
    if (record.status === 'cancelled') {
      return apiError(locale, 'EVENT_CANCELLED', apiMessage(locale, 'api.eventCancelled'), { status: 409 });
    }
    if (!record.sendInvites) {
      return apiError(locale, 'INVITES_DISABLED', apiMessage(locale, 'api.invitesDisabled'), { status: 409 });
    }

    await retryEventNotifications(id, getAppUrlFromRequest(request));
    const event = getEventDetail(id, viewer);
    return Response.json({ event }, { headers: { 'Cache-Control': 'no-store' } });
  } catch (error) {
    console.error('[api/events/:id/notify] POST failed', error);
    return apiError(locale, 'NOTIFY_FAILED', apiMessage(locale, 'api.notifyFailed'), { status: 500 });
  }
}
