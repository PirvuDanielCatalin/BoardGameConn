import { expect, type Page } from '@playwright/test';

export function futureDateISO(daysAhead = 21): string {
  const date = new Date();
  date.setUTCDate(date.getUTCDate() + daysAhead);
  return date.toISOString().slice(0, 10);
}

/** Așteaptă hidratarea completă a paginii (bannerul demo apare doar după montarea providerilor client). */
export async function waitForHydration(page: Page) {
  await expect(page.getByRole('button', { name: /Ascunde mesajul|Hide message|Dismiss/ }).first()).toBeVisible({
    timeout: 15_000,
  });
}

export interface EventFormValues {
  title: string;
  date: string;
  gameName?: string;
  participantName?: string;
  participantEmail?: string;
  participantPhone?: string;
  locationName?: string;
  locationAddress?: string;
  meetLink?: string;
  organizerName?: string;
  organizerEmail?: string;
  isPublic?: boolean;
  sendInvites?: boolean;
}

export async function fillEventForm(page: Page, values: EventFormValues) {
  await page.fill('#event-title', values.title);
  if (values.date) await page.fill('#event-date', values.date);
  await page.fill('#event-location', values.locationName ?? 'Casa Test');
  if (values.locationAddress !== undefined) await page.fill('#event-address', values.locationAddress);
  else await page.fill('#event-address', 'Str. Test 1, București');
  if (values.meetLink) await page.fill('#event-meet', values.meetLink);

  if (values.isPublic === false) {
    await page.getByRole('checkbox', { name: /Eveniment public|Public event/ }).uncheck();
  }
  if (values.sendInvites === false) {
    await page.getByRole('checkbox', { name: /Trimite notificările imediat|Send notifications immediately/ }).uncheck();
  }

  if (values.gameName) {
    await page.getByRole('checkbox', { name: new RegExp(`^Selectează ${values.gameName}$|^Select ${values.gameName}$`) }).check();
  }

  if (values.participantName) {
    await page.fill('#participant-1-name', values.participantName);
    if (values.participantEmail) await page.fill('#participant-1-email', values.participantEmail);
    if (values.participantPhone) await page.fill('#participant-1-phone', values.participantPhone);
  }

  await page.fill('#organizer-name', values.organizerName ?? 'Andrei Test');
  if (values.organizerEmail) await page.fill('#organizer-email', values.organizerEmail);
}

export async function submitEventForm(page: Page) {
  await page.locator('button[type="submit"]:visible').first().click();
}

export async function getEventIdFromUrl(page: Page): Promise<string> {
  const match = /\/evenimente\/([^/?#]+)/.exec(page.url());
  if (!match) throw new Error(`URL-ul nu conține un ID de eveniment: ${page.url()}`);
  return match[1]!;
}
