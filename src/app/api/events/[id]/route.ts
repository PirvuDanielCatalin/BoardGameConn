import { apiError, apiMessage, readRequestLocale } from '@/lib/api-helpers';
import { resolveViewer } from '@/lib/auth';
import { getAppUrlFromRequest } from '@/lib/config';
import { getEventDetail, getEventRecord, isEventOrganizer } from '@/lib/db';
import { cancelEventNotifications } from '@/lib/notifications';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(request: Request, context: RouteContext) {
  const locale = readRequestLocale(request);
  try {
    const { id } = await context.params;
    const { viewer } = await resolveViewer(request);
    const event = getEventDetail(id, viewer);
    if (!event) {
      return apiError(locale, 'EVENT_NOT_FOUND', apiMessage(locale, 'api.eventNotFound'), { status: 404 });
    }
    return Response.json({ event }, { headers: { 'Cache-Control': 'no-store' } });
  } catch (error) {
    console.error('[api/events/:id] GET failed', error);
    return apiError(locale, 'SERVER_ERROR', apiMessage(locale, 'api.serverError'), { status: 500 });
  }
}

export async function DELETE(request: Request, context: RouteContext) {
  const locale = readRequestLocale(request);
  try {
    const { id } = await context.params;
    const record = getEventRecord(id);
    if (!record) {
      return apiError(locale, 'EVENT_NOT_FOUND', apiMessage(locale, 'api.eventNotFound'), { status: 404 });
    }
    const { viewer } = await resolveViewer(request);
    if (!isEventOrganizer(record, viewer)) {
      return apiError(locale, 'FORBIDDEN', apiMessage(locale, 'api.forbidden'), { status: 403 });
    }
    if (record.status !== 'cancelled') {
      await cancelEventNotifications(id, getAppUrlFromRequest(request));
    }
    const event = getEventDetail(id, viewer);
    return Response.json({ event }, { headers: { 'Cache-Control': 'no-store' } });
  } catch (error) {
    console.error('[api/events/:id] DELETE failed', error);
    return apiError(locale, 'CANCEL_FAILED', apiMessage(locale, 'api.cancelFailed'), { status: 500 });
  }
}
