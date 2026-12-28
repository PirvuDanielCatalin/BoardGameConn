import { expect, test } from '@playwright/test';
import { waitForHydration } from './helpers';

test.describe('Comutarea limbii RO ↔ EN și PWA', () => {
  test('schimbă limba instant fără schimbarea URL-ului, salvează cookie-ul și persistă în tot site-ul', async ({
    page,
    context,
  }) => {
    await page.goto('/');
    await waitForHydration(page);
    await expect(page.locator('html')).toHaveAttribute('lang', 'ro');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Jocuri bune.');

    const roUrl = page.url();
    await page.getByRole('button', { name: 'EN', exact: true }).first().click();
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Good games.');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Better game nights.');
    expect(page.url()).toBe(roUrl);

    const cookies = await context.cookies();
    expect(cookies.find((cookie) => cookie.name === 'bgc_lang')?.value).toBe('en');

    // Persists after reload and on other pages
    await page.reload();
    await waitForHydration(page);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Good games.');

    await page.goto('/jocuri/uno');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('UNO');
    await expect(page.getByRole('button', { name: 'Add to collection: UNO' })).toBeVisible();
    await expect(page.getByText('2–10 players').first()).toBeVisible();
    await expect(page.getByRole('button', { name: /Rulează videoclipul/ })).toHaveCount(0);

    // The form and validation are in English
    await page.goto('/evenimente/nou');
    await waitForHydration(page);
    await expect(page.getByRole('heading', { level: 1, name: 'Create an event' })).toBeVisible();
    await expect(page.getByLabel('Title *')).toBeVisible();
    await expect(page.getByText('Send notifications immediately').first()).toBeVisible();
    await page.locator('button[type="submit"]:visible').first().click();
    await expect(page.getByText('Check the fields highlighted below.')).toBeVisible();
    await expect(page.locator('#event-title-error')).toContainText('The title must be at least 3 characters long.');
    await expect(page.locator('#event-time-error')).toHaveCount(0);
    await expect(page.getByText('Choose at least one game.').first()).toBeVisible();
    await expect(page.getByText('Add at least one participant.').first()).toBeVisible();

    // Switches back to Romanian from the header
    await page.getByRole('button', { name: 'RO', exact: true }).first().click();
    await expect(page.locator('html')).toHaveAttribute('lang', 'ro');
    await expect(page.getByRole('heading', { level: 1, name: 'Creează un eveniment' })).toBeVisible();
    await expect(page.getByText('Trimite notificările imediat').first()).toBeVisible();
    const cookiesAfter = await context.cookies();
    expect(cookiesAfter.find((cookie) => cookie.name === 'bgc_lang')?.value).toBe('ro');
    await expect(page).toHaveURL(/\/evenimente\/nou$/);
  });

  test('manifestul, iconițele, meta-urile iOS și service worker-ul sunt configurate corect', async ({
    page,
    request,
  }) => {
    const manifestResponse = await request.get('/manifest.webmanifest');
    expect(manifestResponse.status()).toBe(200);
    expect(manifestResponse.headers()['content-type']).toContain('application/manifest+json');
    const manifest = (await manifestResponse.json()) as {
      name: string;
      short_name: string;
      display: string;
      start_url: string;
      icons: { src: string; sizes: string; purpose?: string }[];
      shortcuts?: { url: string }[];
    };
    expect(manifest.name).toContain('BoardGameConn');
    expect(manifest.display).toBe('standalone');
    expect(manifest.start_url).toBe('/?source=pwa');
    expect(manifest.icons.some((icon) => icon.sizes === '192x192')).toBe(true);
    expect(manifest.icons.some((icon) => icon.sizes === '512x512')).toBe(true);
    expect(manifest.icons.some((icon) => icon.purpose?.includes('maskable'))).toBe(true);
    expect(manifest.shortcuts?.some((shortcut) => shortcut.url === '/evenimente/nou')).toBe(true);

    for (const asset of [
      '/icons/icon-192.png',
      '/icons/icon-512.png',
      '/icons/maskable-512.png',
      '/icons/icon.svg',
      '/apple-touch-icon.png',
      '/favicon.ico',
    ]) {
      const response = await request.get(asset);
      expect(response.status(), asset).toBe(200);
    }

    const swResponse = await request.get('/sw.js');
    expect(swResponse.status()).toBe(200);
    expect(swResponse.headers()['content-type']).toContain('javascript');
    expect(swResponse.headers()['cache-control']).toContain('no-store');
    const swText = await swResponse.text();
    expect(swText).toContain("const VERSION = 'bgc-v1'");
    expect(swText).toContain('networkFirstPage');
    expect(swText).not.toContain('caches.match(\'/api/');

    await page.goto('/');
    await expect(page.locator('meta[name="viewport"]')).toHaveAttribute('content', /viewport-fit=cover/);
    await expect(page.locator('meta[name="apple-mobile-web-app-capable"]')).toHaveAttribute('content', 'yes');
    await expect(page.locator('meta[name="apple-mobile-web-app-title"]')).toHaveAttribute('content', 'BoardGameConn');
    await expect(page.locator('meta[name="apple-mobile-web-app-status-bar-style"]')).toHaveAttribute(
      'content',
      'default',
    );
    await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute('content', '#1d1a16');
    await expect(page.locator('meta[name="format-detection"]')).toHaveAttribute('content', /telephone=no/);
    await expect(page.locator('link[rel="manifest"]')).toHaveAttribute('href', '/manifest.webmanifest');
    await expect(page.locator('link[rel="apple-touch-icon"]')).toHaveAttribute('href', '/apple-touch-icon.png');
    expect(await page.locator('link[rel="apple-touch-startup-image"]').count()).toBeGreaterThanOrEqual(8);

    // In the production build, the service worker is registered and takes control.
    const swReady = await page.evaluate(async () => {
      const registration = await navigator.serviceWorker.ready;
      return { scope: registration.scope, active: Boolean(registration.active) };
    });
    expect(swReady.active).toBe(true);
    expect(swReady.scope).toContain('http://127.0.0.1');

    // The /offline page is available even without a network once the SW has taken control.
    await page.reload();
    await page.waitForFunction(() => Boolean(navigator.serviceWorker.controller));
    await page.waitForTimeout(500);
    await contextSetOffline(page, true);
    await page.goto('/offline');
    await expect(page.getByRole('heading', { name: 'Ești offline' })).toBeVisible();
    await contextSetOffline(page, false);
  });
});

async function contextSetOffline(page: import('@playwright/test').Page, offline: boolean) {
  const context = page.context();
  await context.setOffline(offline);
}
