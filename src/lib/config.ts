/** Server configuration: reads environment variables and exposes the available integrations. */

function readEnv(name: string): string | undefined {
  const value = process.env[name];
  if (typeof value !== 'string') return undefined;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : undefined;
}

export interface FeatureFlags {
  clerk: boolean;
  googleCalendar: boolean;
  email: boolean;
  sms: boolean;
}

export function isClerkConfigured(): boolean {
  return Boolean(readEnv('NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY') && readEnv('CLERK_SECRET_KEY'));
}

export interface GoogleConfig {
  calendarId: string;
  mode: 'oauth' | 'service-account';
  clientId?: string;
  clientSecret?: string;
  refreshToken?: string;
  serviceAccountEmail?: string;
  privateKey?: string;
  impersonateEmail?: string;
}

export function getGoogleConfig(): GoogleConfig | null {
  const calendarId = readEnv('GOOGLE_CALENDAR_ID');
  const clientId = readEnv('GOOGLE_CLIENT_ID');
  const clientSecret = readEnv('GOOGLE_CLIENT_SECRET');
  const refreshToken = readEnv('GOOGLE_REFRESH_TOKEN');
  if (clientId && clientSecret && refreshToken) {
    return {
      mode: 'oauth',
      calendarId: calendarId ?? 'primary',
      clientId,
      clientSecret,
      refreshToken,
    };
  }

  const serviceAccountEmail = readEnv('GOOGLE_SERVICE_ACCOUNT_EMAIL');
  const privateKey = readEnv('GOOGLE_PRIVATE_KEY');
  if (serviceAccountEmail && privateKey && calendarId) {
    return {
      mode: 'service-account',
      calendarId,
      serviceAccountEmail,
      privateKey: privateKey.replace(/\\n/g, '\n'),
      impersonateEmail: readEnv('GOOGLE_IMPERSONATE_EMAIL'),
    };
  }
  return null;
}

export interface EmailConfig {
  apiKey: string;
  fromEmail: string;
  fromName: string;
}

export function getEmailConfig(): EmailConfig | null {
  const apiKey = readEnv('RESEND_API_KEY');
  const fromEmail = readEnv('RESEND_FROM_EMAIL');
  if (!apiKey || !fromEmail) return null;
  return {
    apiKey,
    fromEmail,
    fromName: readEnv('RESEND_FROM_NAME') ?? 'BoardGameConn',
  };
}

export interface SmsConfig {
  accountSid: string;
  authToken: string;
  fromNumber: string;
}

export function getSmsConfig(): SmsConfig | null {
  const accountSid = readEnv('TWILIO_ACCOUNT_SID');
  const authToken = readEnv('TWILIO_AUTH_TOKEN');
  const fromNumber = readEnv('TWILIO_FROM_NUMBER');
  if (!accountSid || !authToken || !fromNumber) return null;
  return { accountSid, authToken, fromNumber };
}

export function getFeatureFlags(): FeatureFlags {
  return {
    clerk: isClerkConfigured(),
    googleCalendar: Boolean(getGoogleConfig()),
    email: Boolean(getEmailConfig()),
    sms: Boolean(getSmsConfig()),
  };
}

export function getClerkPublishableKey(): string | undefined {
  return readEnv('NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY');
}

/** The application's public URL, explicitly configured (used in emails and as a fallback). */
export function getConfiguredAppUrl(): string | undefined {
  const raw = readEnv('APP_URL') ?? readEnv('NEXT_PUBLIC_APP_URL');
  if (!raw) return undefined;
  return raw.replace(/\/+$/, '');
}

export function getAppUrlFromRequest(request: Request): string {
  const configured = getConfiguredAppUrl();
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
