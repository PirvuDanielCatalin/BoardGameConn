import { getSmsConfig } from './config';

export interface SendSmsResult {
  ok: boolean;
  skipped?: boolean;
  sid?: string;
  error?: string;
}

/** Sends an SMS via the Twilio REST API. The message is preemptively truncated at 320 characters. */
export async function sendSms(params: { to: string; body: string }): Promise<SendSmsResult> {
  const config = getSmsConfig();
  if (!config) return { ok: false, skipped: true, error: 'Twilio nu este configurat.' };

  const body = params.body.length > 320 ? `${params.body.slice(0, 317)}...` : params.body;
  const url = `https://api.twilio.com/2010-04-01/Accounts/${encodeURIComponent(config.accountSid)}/Messages.json`;
  const auth = Buffer.from(`${config.accountSid}:${config.authToken}`).toString('base64');
  const form = new URLSearchParams({
    To: params.to,
    From: config.fromNumber,
    Body: body,
  });

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        Authorization: `Basic ${auth}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: form.toString(),
      signal: AbortSignal.timeout(15_000),
    });
    if (!response.ok) {
      let message = `HTTP ${response.status}`;
      try {
        const data = (await response.json()) as { message?: string; code?: number };
        if (data.message) message = data.code ? `${data.message} (${data.code})` : data.message;
      } catch {
        // keep the HTTP message
      }
      return { ok: false, error: `Twilio: ${message}`.slice(0, 400) };
    }
    const data = (await response.json()) as { sid?: string };
    return { ok: true, sid: data.sid };
  } catch (error) {
    return {
      ok: false,
      error: `Twilio: ${error instanceof Error ? error.message : 'eroare de rețea'}`.slice(0, 400),
    };
  }
}
