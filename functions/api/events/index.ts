import { apiError, apiMessage, readRequestLocale, zodErrorResponse } from '../../../src/lib/api-helpers';
import {
  getClerkProfile,
  hashOrganizerKey,
  isValidOrganizerKey,
  readOrganizerKeyHeader,
  resolveViewer,
} from '../../../src/lib/auth';
import { getAppUrlFromRequest } from '../../../src/lib/config';
import { getDatabase } from '../../../src/lib/d1-factory';
import {
  getEventDetail,
  insertEvent,
  listOrganizerEvents,
  listPublicEvents,
} from '../../../src/lib/db';
import { runEventNotifications } from '../../../src/lib/notifications';
import { checkRateLimit, getClientIp } from '../../../src/lib/rate-limit';
import { computeEventWindow, createValidation } from '../../../src/lib/validation';
import { generateOrganizerKey, type PagesFunction } from '../../../src/lib/pages-env';

const CREATE_LIMIT = 20;
const CREATE_WINDOW_MS = 10 * 60 * 1000;

export const onRequestGet: PagesFunction = async ({ request, env }) => {
  const locale = readRequestLocale(request);
  try {
    const db = getDatabase(env);
    const url = new URL(request.url);
    const scope = url.searchParams.get('scope');
    if (scope === 'mine') {
      const { viewer } = await resolveViewer(request, env);
      const events = await listOrganizerEvents(db, viewer);
      return Response.json({ events }, { headers: { 'Cache-Control': 'no-store' } });
    }
    const events = await listPublicEvents(db, new Date());
    return Response.json({ events });
  } catch (error) {
    console.error('[api/events] GET failed', error);
    return apiError(locale, 'SERVER_ERROR', apiMessage(locale, 'api.serverError'), { status: 500 });
  }
};

export const onRequestPost: PagesFunction = async ({ request, env }) => {
  let locale = readRequestLocale(request);
  try {
    const db = getDatabase(env);
    const rate = checkRateLimit(`create:${getClientIp(request)}`, CREATE_LIMIT, CREATE_WINDOW_MS);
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

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return apiError(locale, 'INVALID_JSON', apiMessage(locale, 'api.invalidJson'));
    }
    locale = readRequestLocale(request, body);

    const { eventInputSchema } = createValidation(locale);
    const parsed = eventInputSchema.safeParse(body);
    if (!parsed.success) return zodErrorResponse(locale, parsed.error);
    const input = parsed.data;

    const viewerResult = await resolveViewer(request, env);
    if (
      viewerResult.tokenPresent &&
      viewerResult.tokenInvalid &&
      Boolean((typeof env.CLERK_SECRET_KEY === 'string' ? env.CLERK_SECRET_KEY : '').trim())
    ) {
      // The token was sent but cannot be verified: we do not create an "orphan" event.
      return apiError(locale, 'AUTH_ERROR', apiMessage(locale, 'api.authError'), { status: 401 });
    }

    const viewer = viewerResult.viewer;
    let organizerName = input.organizerName;
    let organizerEmail = input.organizerEmail;
    if (viewer.userId) {
      const profile = await getClerkProfile(viewer.userId, env);
      if (!organizerName) organizerName = profile.name;
      if (!organizerEmail) organizerEmail = profile.email;
    }
    if (!organizerName || organizerName.trim().length < 2) {
      organizerName = locale === 'en' ? 'Organiser' : 'Organizator';
    }

    const headerKey = readOrganizerKeyHeader(request);
    const generatedKey = headerKey ? null : generateOrganizerKey();
    const organizerKey = headerKey ?? generatedKey;
    const organizerKeyHash =
      organizerKey && isValidOrganizerKey(organizerKey)
        ? await hashOrganizerKey(organizerKey)
        : null;

    const { startsAt, endsAt } = computeEventWindow(input);
    const now = new Date().toISOString();
    const id = crypto.randomUUID();

    await insertEvent(
      db,
      {
        id,
        title: input.title,
        description: input.description ?? '',
        startsAt: startsAt.toISOString(),
        endsAt: endsAt.toISOString(),
        timeZone: input.timeZone,
        locationName: input.locationName,
        locationAddress: input.locationAddress ?? '',
        isPublic: input.isPublic ?? true,
        locale,
        organizerId: viewer.userId ?? null,
        organizerKeyHash,
        organizerName: organizerName.trim(),
        organizerEmail: organizerEmail ?? null,
        sendInvites: input.sendInvites ?? true,
        createdAt: now,
        updatedAt: now,
      },
      input.games,
      input.participants.map((participant, index) => ({
        id: crypto.randomUUID(),
        name: participant.name,
        email: participant.email ?? null,
        phone: participant.phone ?? null,
        position: index,
        createdAt: now,
      })),
    );

    const detailViewer = { userId: viewer.userId, organizerKeyHash: organizerKeyHash ?? undefined };
    await runEventNotifications(db, env, id, getAppUrlFromRequest(request, env));
    const event = await getEventDetail(db, id, detailViewer);
    return Response.json(
      { event, ...(generatedKey ? { organizerKey: generatedKey } : {}) },
      { status: 201, headers: { 'Cache-Control': 'no-store' } },
    );
  } catch (error) {
    console.error('[api/events] POST failed', error);
    return apiError(locale, 'CREATE_FAILED', apiMessage(locale, 'api.createFailed'), { status: 500 });
  }
};
