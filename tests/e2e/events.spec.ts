import { expect, test } from '@playwright/test';
import {
  fillEventForm,
  futureDateISO,
  getEventIdFromUrl,
  submitEventForm,
  waitForHydration,
} from './helpers';

test.describe('Evenimente: creare, notificări, listare publică și anulare', () => {
  test('formularul validează câmpurile obligatorii în română', async ({ page }) => {
    await page.goto('/evenimente/nou');
    await waitForHydration(page);

    await submitEventForm(page);

    await expect(page.getByText('Verifică câmpurile marcate mai jos.')).toBeVisible();
    await expect(page.locator('#event-title-error')).toContainText('Titlul trebuie să aibă cel puțin 3 caractere.');
    await expect(page.getByText('Alege cel puțin un joc.').first()).toBeVisible();
    await expect(page.getByText('Adaugă cel puțin un participant.').first()).toBeVisible();
    await expect(page.getByText('Completează numele organizatorului.').first()).toBeVisible();
    await expect(page.getByText('Alege data evenimentului.').first()).toBeVisible();
    await expect(page).toHaveURL(/\/evenimente\/nou$/);

    // Email invalid pentru participant
    await fillEventForm(page, {
      title: 'Seară validare',
      date: futureDateISO(14),
      gameName: 'UNO',
      participantName: 'Maria Validare',
      participantEmail: 'nu-e-email',
      organizerName: 'Andrei Validare',
    });
    await submitEventForm(page);
    await expect(page.locator('#participant-1-email-error')).toContainText('Adresa de email nu este validă.');
    await expect(page).toHaveURL(/\/evenimente\/nou$/);
  });

  test('creează un eveniment, trimite/retrimite notificările, apare în liste și se anulează', async ({
    page,
    browser,
  }) => {
    const title = `Seara E2E ${Date.now()}`;
    const date = futureDateISO(21);

    await page.goto('/evenimente/nou');
    await waitForHydration(page);

    await fillEventForm(page, {
      title,
      date,
      gameName: 'UNO',
      participantName: 'Maria Test',
      participantEmail: 'maria@example.com',
      participantPhone: '0712 345 678',
      meetLink: 'https://meet.google.com/abc-defg-hij',
      locationName: 'Casa Test',
      locationAddress: 'Str. Test 1, București',
      organizerName: 'Andrei Test',
      organizerEmail: 'andrei@example.com',
    });
    await page.getByRole('checkbox', { name: 'Selectează Azul' }).check();

    await submitEventForm(page);
    await page.waitForURL(/\/evenimente\/[^/?]+\?created=1$/, { timeout: 20_000 });
    const eventId = await getEventIdFromUrl(page);
    const eventUrl = page.url().replace(/\?created=1$/, '');

    await expect(page.getByRole('heading', { level: 1 })).toContainText(title);
    await expect(page.getByText('Eveniment creat!')).toBeVisible();
    await expect(page.getByText('Organizator', { exact: true }).first()).toBeVisible();
    await expect(page.getByText('Maria Test')).toBeVisible();
    await expect(page.getByText('maria@example.com')).toBeVisible();
    await expect(page.getByText('+40712345678')).toBeVisible();
    await expect(page.getByRole('link', { name: 'Intră pe Google Meet' })).toHaveAttribute(
      'href',
      'https://meet.google.com/abc-defg-hij',
    );
    await expect(page.locator('a[href^="/jocuri/uno"]')).toBeVisible();
    await expect(page.locator('a[href^="/jocuri/azul"]')).toBeVisible();

    // Fără integrări configurate, toate canalele sunt „Neconfigurat”.
    await expect(page.getByText('Neconfigurat').first()).toBeVisible();
    await expect(page.getByText('Netrimis către calendar')).toBeVisible();
    await expect(page.getByText('0 trimise').first()).toBeVisible();

    // Link .ics valabil
    const icsResponse = await page.request.get(`/api/events/${eventId}/ics`);
    expect(icsResponse.status()).toBe(200);
    expect(icsResponse.headers()['content-type']).toContain('text/calendar');
    const icsText = await icsResponse.text();
    expect(icsText).toContain('BEGIN:VCALENDAR');
    expect(icsText).toContain(title);
    expect(icsText).toContain('https://meet.google.com/abc-defg-hij');

    // Retrimitere notificări (rămân neconfigurate / sărite)
    await page.getByRole('button', { name: 'Retrimite notificările' }).click();
    await expect(page.getByText('Notificările au fost reprocesate.')).toBeVisible({ timeout: 15_000 });

    // Vizualizare publică (fără cheia de organizator): datele de contact sunt mascate
    const guestContext = await browser.newContext();
    const guestPage = await guestContext.newPage();
    await guestPage.goto(eventUrl);
    await expect(guestPage.getByRole('heading', { level: 1 })).toContainText(title);
    await expect(guestPage.getByText('Maria Test')).toBeVisible();
    await expect(guestPage.getByText('maria@example.com')).toHaveCount(0);
    await expect(guestPage.getByText('+40712345678')).toHaveCount(0);
    await expect(guestPage.getByRole('button', { name: 'Retrimite notificările' })).toHaveCount(0);
    await expect(guestPage.getByRole('button', { name: 'Anulează evenimentul' })).toHaveCount(0);
    await expect(guestPage.getByText('Doar organizatorul poate administra acest eveniment.')).toBeVisible();
    await guestContext.close();

    // Apare în lista publică
    await page.goto('/evenimente');
    await expect(page.getByRole('heading', { name: 'Evenimente', exact: true })).toBeVisible();
    await expect(page.getByRole('link', { name: title, exact: true })).toBeVisible();

    // Apare în „Evenimentele mele”
    await page.getByRole('tab', { name: /Evenimentele mele/ }).click();
    await expect(page.getByRole('link', { name: title, exact: true })).toBeVisible();

    // Anulare din pagina evenimentului
    await page.goto(eventUrl);
    await expect(page.getByRole('heading', { level: 1 })).toContainText(title);
    await page.getByRole('button', { name: 'Anulează evenimentul' }).click();
    await expect(page.getByText('Sigur anulezi evenimentul?')).toBeVisible();
    await page.getByRole('button', { name: 'Da, anulează' }).click();
    await expect(page.getByText('Acest eveniment a fost anulat.')).toBeVisible({ timeout: 15_000 });
    await expect(page.getByRole('button', { name: 'Anulează evenimentul' })).toHaveCount(0);
    await expect(page.getByText('Anulat').first()).toBeVisible();

    // Nu mai apare în lista publică, dar rămâne în „Evenimentele mele”
    await page.goto('/evenimente');
    await expect(page.getByRole('heading', { name: 'Evenimente', exact: true })).toBeVisible();
    await expect(page.getByRole('link', { name: title, exact: true })).toHaveCount(0);
    await page.getByRole('tab', { name: /Evenimentele mele/ }).click();
    await expect(page.getByRole('link', { name: title, exact: true })).toBeVisible();
    await expect(page.getByText('Anulat').first()).toBeVisible();
  });

  test('evenimentul privat (doar cu linkul) și fără notificări nu apare în lista publică', async ({ page }) => {
    const title = `Privat E2E ${Date.now()}`;

    await page.goto('/evenimente/nou');
    await waitForHydration(page);

    await fillEventForm(page, {
      title,
      date: futureDateISO(28),
      gameName: 'Saboteur',
      participantName: 'Ion Telefon',
      participantPhone: '0722 333 444',
      locationName: 'Sala Privată',
      organizerName: 'Andrei Test',
      isPublic: false,
      sendInvites: false,
    });

    await submitEventForm(page);
    await page.waitForURL(/\/evenimente\/[^/?]+\?created=1$/, { timeout: 20_000 });
    await expect(page.getByRole('heading', { level: 1 })).toContainText(title);
    await expect(page.getByText('Doar cu linkul').first()).toBeVisible();
    await expect(page.getByText('Eveniment vizibil doar celor cu linkul — nu apare în lista publică.')).toBeVisible();
    await expect(page.getByText('Vei putea trimite notificările mai târziu din pagina evenimentului.')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Retrimite notificările' })).toHaveCount(0);
    await expect(page.getByText('Ion Telefon')).toBeVisible();
    await expect(page.getByText('+40722333444')).toBeVisible();

    await page.goto('/evenimente');
    await expect(page.getByRole('heading', { name: 'Evenimente', exact: true })).toBeVisible();
    await expect(page.getByRole('link', { name: title, exact: true })).toHaveCount(0);

    await page.getByRole('tab', { name: /Evenimentele mele/ }).click();
    await expect(page.getByRole('link', { name: title, exact: true })).toBeVisible();
    await expect(page.getByText('Doar cu linkul').first()).toBeVisible();
  });

  test('API-ul răspunde localizat la validare și protejează acțiunile de organizator', async ({ request }) => {
    const invalid = await request.post('/api/events', {
      headers: { 'x-bgc-locale': 'en' },
      data: { title: '' },
    });
    expect(invalid.status()).toBe(422);
    const body = (await invalid.json()) as {
      error: string;
      code: string;
      issues?: { path: string; message: string }[];
    };
    expect(body.code).toBe('INVALID_INPUT');
    expect(body.error).toContain('The title');
    expect(body.issues?.some((issue) => issue.path === 'title')).toBe(true);

    const missing = await request.get('/api/events/nu-exista');
    expect(missing.status()).toBe(404);
    const missingBody = (await missing.json()) as { code: string };
    expect(missingBody.code).toBe('EVENT_NOT_FOUND');

    const notifyMissing = await request.post('/api/events/nu-exista/notify');
    expect(notifyMissing.status()).toBe(404);

    const deleteMissing = await request.delete('/api/events/nu-exista');
    expect(deleteMissing.status()).toBe(404);
  });
});
