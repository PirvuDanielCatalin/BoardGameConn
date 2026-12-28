import { expect, test, type Page } from '@playwright/test';
import { waitForHydration } from './helpers';

test.use({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 3,
  isMobile: true,
  hasTouch: true,
  userAgent:
    'Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.5 Mobile/15E148 Safari/604.1',
});

async function expectNoHorizontalOverflow(page: Page) {
  const overflow = await page.evaluate(() => {
    const root = document.documentElement;
    return root.scrollWidth - Math.max(root.clientWidth, window.innerWidth);
  });
  expect(overflow, 'pagina nu trebuie să depășească orizontal ecranul').toBeLessThanOrEqual(1);
}

test.describe('Experiență mobilă iOS (390×844, Safari iPhone)', () => {
  test('meniul mobil, navigarea și layout-ul fără overflow orizontal', async ({ page }) => {
    await page.goto('/');
    await waitForHydration(page);
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Jocuri bune.');
    await expectNoHorizontalOverflow(page);

    const menuButton = page.getByRole('button', { name: 'Deschide meniul' });
    await expect(menuButton).toBeVisible();
    await menuButton.click();
    const mobileNav = page.locator('#mobile-nav');
    await expect(mobileNav).toBeVisible();
    await expect(mobileNav.getByRole('link', { name: 'Jocuri', exact: true })).toBeVisible();
    await expect(mobileNav.getByRole('link', { name: 'Colecție', exact: true })).toBeVisible();
    await expect(mobileNav.getByRole('link', { name: 'Evenimente', exact: true })).toBeVisible();

    await mobileNav.getByRole('link', { name: 'Jocuri', exact: true }).click();
    await expect(page).toHaveURL(/\/jocuri$/);
    await expect(page.getByRole('heading', { name: 'Jocurile din catalog' })).toBeVisible();
    await expect(page.locator('article.neo-card')).toHaveCount(396);
    await expect(page.locator('#mobile-nav')).toHaveCount(0);
    await expectNoHorizontalOverflow(page);

    await page.goto('/jocuri/uno');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('UNO');
    await expectNoHorizontalOverflow(page);
  });

  test('inputurile au cel puțin 16px pe mobil (fără zoom automat în iOS)', async ({ page }) => {
    await page.goto('/jocuri');
    await waitForHydration(page);
    const searchFontSize = await page.locator('#games-search').evaluate((element) => parseFloat(getComputedStyle(element).fontSize));
    expect(searchFontSize).toBeGreaterThanOrEqual(16);
    await expectNoHorizontalOverflow(page);

    await page.goto('/evenimente/nou');
    await waitForHydration(page);
    await expectNoHorizontalOverflow(page);

    const sizes = await page
      .locator('#event-form input:not([type="checkbox"]):not([type="radio"]), #event-form select, #event-form textarea')
      .evaluateAll((elements) =>
        elements
          .filter((element) => {
            const rect = element.getBoundingClientRect();
            const style = getComputedStyle(element);
            return rect.width > 0 && rect.height > 0 && style.visibility !== 'hidden' && style.display !== 'none';
          })
          .map((element) => ({
            id: element.id || element.getAttribute('name') || element.tagName,
            fontSize: parseFloat(getComputedStyle(element).fontSize),
          })),
      );
    expect(sizes.length).toBeGreaterThanOrEqual(10);
    for (const item of sizes) {
      expect(item.fontSize, `font-size prea mic pentru ${item.id}`).toBeGreaterThanOrEqual(16);
    }

    // Meniul mobil rămâne utilizabil și în pagina formularului
    await page.getByRole('button', { name: 'Deschide meniul' }).click();
    await expect(page.locator('#mobile-nav')).toBeVisible();
    await expectNoHorizontalOverflow(page);
  });

  test('cardul de instalare afișează instrucțiunile iOS în Safari', async ({ page }) => {
    await page.goto('/');
    await waitForHydration(page);

    await page.getByRole('button', { name: 'Deschide meniul' }).click();
    const mobileNav = page.locator('#mobile-nav');
    await mobileNav.getByRole('button', { name: 'Instalează', exact: true }).click();

    const card = page.locator('aside[aria-label="Instalează BoardGameConn"]');
    await expect(card).toBeVisible();
    await expect(card).toContainText('Instalează BoardGameConn');
    await expect(card).toContainText('Pe iPhone sau iPad: apasă Partajează, apoi „Adaugă la ecranul principal”.');
    await expect(card).toContainText('Dacă nu vezi opțiunea, deschide pagina în Safari.');
    await expect(card.getByRole('button', { name: 'Instalează aplicația' })).toHaveCount(0);
    await expectNoHorizontalOverflow(page);

    await card.getByRole('button', { name: 'Mai târziu' }).click();
    await expect(card).toHaveCount(0);
    const dismissed = await page.evaluate(() => window.localStorage.getItem('bgc:install-dismissed'));
    expect(dismissed).toBe('1');

    await page.reload();
    await waitForHydration(page);
    await expect(page.locator('aside[aria-label="Instalează BoardGameConn"]')).toHaveCount(0);
  });
});
