import { expect, test } from '@playwright/test';
import { waitForHydration } from './helpers';

test.describe('Pagini legale', () => {
  test('footer-ul leagă toate documentele legale și pagina se traduce instant în EN', async ({ page }) => {
    await page.goto('/');
    await waitForHydration(page);

    for (const slug of ['privacy', 'gdpr', 'terms', 'cookies']) {
      await expect(page.locator(`footer a[href="/legal/${slug}"]`)).toBeVisible();
    }

    await page.locator('footer a[href="/legal/privacy"]').click();
    await expect(page).toHaveURL(/\/legal\/privacy$/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Politica de confidențialitate');

    await page.getByRole('button', { name: 'EN', exact: true }).first().click();
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Privacy policy');
    await expect(page).toHaveURL(/\/legal\/privacy$/);

    await page.locator('footer a[href="/legal/terms"]').click();
    await expect(page).toHaveURL(/\/legal\/terms$/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Terms and conditions');
  });

  test('un slug necunoscut returnează 404', async ({ request }) => {
    const response = await request.get('/legal/unknown');
    expect(response.status()).toBe(404);
  });
});
