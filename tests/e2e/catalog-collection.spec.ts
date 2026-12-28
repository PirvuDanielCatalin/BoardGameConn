import { expect, test } from '@playwright/test';
import { waitForHydration } from './helpers';

test.describe('Catalog, pagini de joc și colecția personală', () => {
  test('homepage-ul și catalogul afișează toate cele 396 jocuri', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'ro');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Jocuri bune.');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Seri și mai bune.');

    await page.getByRole('link', { name: 'Jocuri', exact: true }).first().click();
    await expect(page).toHaveURL(/\/jocuri$/);
    await expect(page.getByRole('heading', { name: 'Jocurile din catalog' })).toBeVisible();
    await expect(page.getByRole('status').filter({ hasText: '396 jocuri găsite' })).toBeVisible();

    await expect(page.locator('article.neo-card')).toHaveCount(396);
    const hrefs = await page.locator('article.neo-card a[href^="/jocuri/"]').evaluateAll((nodes) =>
      Array.from(new Set(nodes.map((node) => node.getAttribute('href')))),
    );
    expect(hrefs).toHaveLength(396);
    for (const slug of [
      'uno',
      'uno-reverse',
      'carcasone',
      'azul',
      'activity',
      'wingspan',
      'finspan',
      'wirmspan',
      'carti-de-joc',
      'ticket-to-ride',
      'hitster',
      'shit-happends',
      'saboteur',
      'saboteur-2',
      'splendor',
      'catan',
      'exploding-kittens',
      'lost-ruins-of-arnak',
      '7-wonders',
      'saboteur-lost-mines',
      'pandemic',
      'poker',
      'taboo',
      'alias',
      'monopoly',
      'werewolf',
      'mafia',
      'unstable-unicorns',
      'wingspan-european',
      'wingspan-oceania',
      'wingspan-asia',
      'wingspan-americas',
      'splendor-cities',
      'splendor-silk-road',
      'splendor-sun-never-sets',
      'exploding-kittens-imploding',
      'exploding-kittens-streaking',
      'exploding-kittens-barking',
      '7-wonders-leaders',
      '7-wonders-cities',
      '7-wonders-armada',
      '7-wonders-edifice',
      'pandemic-on-the-brink',
      'pandemic-in-the-lab',
      'pandemic-state-of-emergency',
      'unstable-unicorns-dragons',
      'unstable-unicorns-rainbow-apocalypse',
      'unstable-unicorns-legends',
      'unstable-unicorns-adventures',
      'unstable-unicorns-nightmares',
      'unstable-unicorns-christmas',
      'carcassonne-inns-cathedrals',
      'carcassonne-traders-builders',
      'carcassonne-dragon-fairy',
      'carcassonne-towers-thieves',
      'carcassonne-messengers-mayors',
      'carcassonne-jousts-crests',
      'carcassonne-siege-defense',
      'carcassonne-castles-bridges',
      'carcassonne-sheep-shepherds',
      'carcassonne-circus-artists',
      'dixit',
      'dixit-odyssey',
      'dixit-quest',
      'dixit-journey',
      'dixit-origins',
      'dixit-daydreams',
      'dixit-memories',
      'dixit-revelations',
      'dixit-harmonies',
      'dixit-anniversary',
      'dixit-mirrors',
    ]) {
      expect(hrefs).toContain(`/jocuri/${slug}`);
    }
  });

  test('căutarea, filtrele, aliasurile și 404 funcționează', async ({ page }) => {
    await page.goto('/jocuri');
    await waitForHydration(page);

    await page.fill('#games-search', 'carcassonne');
    await expect(page.locator('article.neo-card')).toHaveCount(14);
    await expect(page.getByRole('status').filter({ hasText: '14 jocuri găsite' })).toBeVisible();

    await page.fill('#games-search', 'nu-exista-xyz');
    await expect(page.getByRole('heading', { name: 'Niciun joc găsit' })).toBeVisible();
    await expect(page.locator('article.neo-card')).toHaveCount(0);

    await page.getByRole('button', { name: 'Resetează filtrele' }).first().click();
    await expect(page.locator('article.neo-card')).toHaveCount(396);

    // Alias with diacritics → "Cărți de joc" (Șeptică)
    await page.fill('#games-search', 'șeptică');
    await expect(page.locator('article.neo-card')).toHaveCount(1);
    await page.locator('article.neo-card a[href="/jocuri/carti-de-joc"]').last().click();
    await expect(page).toHaveURL(/\/jocuri\/carti-de-joc$/);
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Cărți de joc');

    // Collection-only filter (empty at first) → no results
    await page.goto('/jocuri');
    await waitForHydration(page);
    await page.getByRole('checkbox', { name: 'Doar în colecția mea' }).check();
    await expect(page.getByRole('heading', { name: 'Niciun joc găsit' })).toBeVisible();

    // Duration + complexity filter
    await page.getByRole('checkbox', { name: 'Doar în colecția mea' }).uncheck();
    await page.selectOption('#filter-time', '30');
    await page.selectOption('#filter-complexity', 'easy');
    const filteredCount = await page.locator('article.neo-card').count();
    expect(filteredCount).toBeGreaterThan(0);
    expect(filteredCount).toBeLessThan(396);
    await expect(page.getByRole('button', { name: 'Resetează filtrele' })).toBeVisible();

    await page.goto('/jocuri/nu-exista');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Pagina nu există');
    await expect(page.getByRole('link', { name: 'Vezi jocurile' })).toBeVisible();
  });

  test('pagina jocului afișează reguli, video și corectează numele cerute', async ({ page }) => {
    await page.goto('/jocuri/uno-reverse');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('UNO Reverse');
    await expect(page.getByText(/are nevoie de jocul UNO de bază|extensie/i).first()).toBeVisible();
    await expect(page.getByRole('button', { name: /Rulează videoclipul/ })).toBeVisible();
    await expect(page.locator('a[href="https://www.youtube.com/watch?v=pV-G8fzqmOw"]')).toBeVisible();

    await page.goto('/jocuri/carcasone');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Carcassonne');

    await page.goto('/jocuri/wirmspan');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Wyrmspan');

    await page.goto('/jocuri/shit-happends');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Shit Happens');

    await page.goto('/jocuri/saboteur-2');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Saboteur 2');
    await expect(page.getByRole('button', { name: /Rulează videoclipul/ })).toBeVisible();

    // YouTube facade: the iframe loads only after the click, with no mandatory external network.
    await page.getByRole('button', { name: /Rulează videoclipul/ }).click();
    await expect(page.locator('iframe[src*="youtube-nocookie.com/embed/qfUbNAMcgdQ"]')).toBeVisible();
  });

  test('adaugă jocuri în colecție și wishlist, persistă și se mută/șterge', async ({ page }) => {
    await page.goto('/jocuri/azul');
    await waitForHydration(page);

    const addCollection = page.getByRole('button', { name: 'Adaugă în colecție: Azul' });
    await addCollection.click();
    await expect(page.getByRole('button', { name: 'Scoate din colecție: Azul' })).toHaveAttribute('aria-pressed', 'true');
    await expect(page.getByRole('button', { name: 'Adaugă în wishlist: Azul' })).toHaveAttribute('aria-pressed', 'false');

    await page.goto('/jocuri/wingspan');
    await waitForHydration(page);
    await page.getByRole('button', { name: 'Adaugă în wishlist: Wingspan' }).click();
    await expect(page.getByRole('button', { name: 'Scoate din wishlist: Wingspan' })).toHaveAttribute('aria-pressed', 'true');

    const stored = await page.evaluate(() => window.localStorage.getItem('bgc:collections'));
    expect(JSON.parse(stored ?? '{}')).toEqual({ azul: 'p', wingspan: 'w' });

    // Persists after reload and in the collection
    await page.goto('/colectie');
    await waitForHydration(page);
    await expect(page.getByRole('heading', { name: 'Colecția mea' })).toBeVisible();
    await expect(page.getByText('Ai 1 din 396 jocuri din catalog în colecție.')).toBeVisible();
    await expect(page.getByText('Pe lista de dorințe: 1')).toBeVisible();
    await expect(page.locator('#collection-panel article.neo-card')).toHaveCount(1);
    await expect(page.locator('#collection-panel')).toContainText('Azul');

    await page.getByRole('tab', { name: /Wishlist/ }).click();
    await expect(page.locator('#collection-panel article.neo-card')).toHaveCount(1);
    await expect(page.locator('#collection-panel')).toContainText('Wingspan');

    // Moves Wingspan into the collection (stays on the Wishlist tab, now empty)
    await page.getByRole('button', { name: 'Mută în colecție' }).click();
    await expect(page.locator('#collection-panel')).toContainText('Wishlistul e gol');
    await page.getByRole('tab', { name: /În colecție/ }).click();
    await expect(page.locator('#collection-panel article.neo-card')).toHaveCount(2);
    await expect(page.locator('#collection-panel')).toContainText('Wingspan');

    const storedAfterMove = await page.evaluate(() => window.localStorage.getItem('bgc:collections'));
    expect(JSON.parse(storedAfterMove ?? '{}')).toEqual({ azul: 'p', wingspan: 'p' });

    // Removes Azul from the collection
    await page.getByRole('button', { name: 'Scoate: Azul' }).click();
    await expect(page.locator('#collection-panel article.neo-card')).toHaveCount(1);
    await expect(page.getByText('Ai 1 din 396 jocuri din catalog în colecție.')).toBeVisible();

    await page.reload();
    await waitForHydration(page);
    await expect(page.locator('#collection-panel article.neo-card')).toHaveCount(1);
    await expect(page.locator('#collection-panel')).toContainText('Wingspan');

    // The catalog filters by the saved collection
    await page.goto('/jocuri');
    await waitForHydration(page);
    await page.getByRole('checkbox', { name: 'Doar în colecția mea' }).check();
    await expect(page.locator('article.neo-card')).toHaveCount(1);
    await expect(page.locator('article.neo-card')).toContainText('Wingspan');
  });
});
