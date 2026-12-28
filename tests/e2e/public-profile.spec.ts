import { expect, test } from '@playwright/test';

test.describe('Profilul public în modul demo', () => {
  test('ruta /profil/<username> și aliasul /@<username> răspund 404 fără Clerk', async ({ page }) => {
    const profileResponse = await page.goto('/profil/utilizator-inexistent');
    expect(profileResponse?.status()).toBe(404);
    await expect(page.getByRole('heading', { name: 'Pagina nu există' })).toBeVisible();

    const aliasResponse = await page.goto('/@utilizator-inexistent');
    expect(aliasResponse?.status()).toBe(404);
    await expect(page.getByRole('heading', { name: 'Pagina nu există' })).toBeVisible();
    await expect(page).toHaveURL(/\/@utilizator-inexistent$/);
  });
});
