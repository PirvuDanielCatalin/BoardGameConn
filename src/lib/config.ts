/** Server configuration: reads environment variables and exposes the available integrations. */

export type EnvSource = Record<string, unknown>;

function readEnv(name: string, env: EnvSource = process.env): string | undefined {
  const value = env[name];
  if (typeof value !== 'string') return undefined;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : undefined;
}

export interface FeatureFlags {
  clerk: boolean;
  calcom: boolean;
  email: boolean;
  whatsapp: boolean;
  sentry: boolean;
}

export function isClerkConfigured(env: EnvSource = process.env): boolean {
  return Boolean(
    readEnv('NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY', env) && readEnv('CLERK_SECRET_KEY', env),
  );
}

export interface CalcomConfig {
  baseUrl: string;
  apiKey: string;
  eventTypeId?: number;
}

export function getCalcomConfig(env: EnvSource = process.env): CalcomConfig | null {
  const apiKey = readEnv('CALCOM_API_KEY', env);
  if (!apiKey) return null;
  const rawBaseUrl = readEnv('CALCOM_BASE_URL', env) ?? 'https://api.cal.com';
  const rawEventTypeId = readEnv('CALCOM_EVENT_TYPE_ID', env);
  const parsedEventTypeId =
    rawEventTypeId && /^\d+$/.test(rawEventTypeId) ? Number(rawEventTypeId) : undefined;
  return {
    baseUrl: rawBaseUrl.replace(/\/+$/, ''),
    apiKey,
    eventTypeId: parsedEventTypeId,
  };
}

export interface EmailConfig {
  apiKey: string;
  fromEmail: string;
  fromName: string;
}

export function getEmailConfig(env: EnvSource = process.env): EmailConfig | null {
  const apiKey = readEnv('RESEND_API_KEY', env);
  const fromEmail = readEnv('RESEND_FROM_EMAIL', env);
  if (!apiKey || !fromEmail) return null;
  return {
    apiKey,
    fromEmail,
    fromName: readEnv('RESEND_FROM_NAME', env) ?? 'BoardGameConn',
  };
}

export function isSentryConfigured(env: EnvSource = process.env): boolean {
  return Boolean(readEnv('NEXT_PUBLIC_SENTRY_DSN', env) ?? readEnv('SENTRY_DSN', env));
}

export function getFeatureFlags(env: EnvSource = process.env): FeatureFlags {
  return {
    clerk: isClerkConfigured(env),
    calcom: Boolean(getCalcomConfig(env)),
    email: Boolean(getEmailConfig(env)),
    // WhatsApp invitations use free click-to-chat links and do not require an API key.
    whatsapp: true,
    sentry: isSentryConfigured(env),
  };
}

export function getClerkPublishableKey(env: EnvSource = process.env): string | undefined {
  return readEnv('NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY', env);
}

/** The application's public URL, explicitly configured (used in emails and as a fallback). */
export function getConfiguredAppUrl(env: EnvSource = process.env): string | undefined {
  const raw = readEnv('APP_URL', env) ?? readEnv('NEXT_PUBLIC_APP_URL', env);
  if (!raw) return undefined;
  return raw.replace(/\/+$/, '');
}

export function getAppUrlFromRequest(request: Request, env: EnvSource = process.env): string {
  const configured = getConfiguredAppUrl(env);
  if (configured) return configured;
  try {
    const url = new URL(request.url);
    const forwardedHost = request.headers.get('x-forwarded-host');
    const forwardedProto = request.headers.get('x-forwarded-proto');
    if (forwardedHost) {
      return `${forwardedProto ?? url.protocol.replace(':', '')}://${forwardedHost}`;
    }
    return url.origin;
  } catch {
    return 'http://localhost:3000';
  }
}
