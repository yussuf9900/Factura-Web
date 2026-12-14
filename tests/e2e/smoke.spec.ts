import { test, expect } from '@playwright/test';

test.describe('Factura Web E2E', () => {
  test('la page d’accueil charge avec les sections principales et bascule de thème', async ({
    page,
  }) => {
    await page.goto('/');

    await expect(page.locator('h1')).toContainText('sans connexion');
    await expect(page.getByRole('link', { name: 'Télécharger Factura' })).toBeVisible();
    await expect(page.locator('#scrollytelling')).toBeVisible();

    // Bascule d'écran dans le Scrollytelling 3D
    await page.getByRole('tab', { name: 'Factures' }).click();
    await expect(page.getByText('Facture #0014')).toBeVisible();

    // Bascule dark mode
    const themeBtn = page.getByRole('button', { name: /Passer en mode/i });
    await themeBtn.click();
    await expect(page.locator('html')).toHaveClass(/dark/);
  });

  test('la navigation vers Fonctionnalités, Téléchargement, Changelog et Assistance fonctionne', async ({
    page,
  }) => {
    await page.goto('/');

    const mainNav = page.getByRole('navigation', { name: 'Navigation principale' });

    await mainNav.getByRole('link', { name: 'Fonctionnalités', exact: true }).click();
    await expect(page).toHaveURL(/\/fonctionnalites/);
    await expect(page.locator('h1')).toContainText('Tout ce que Factura fait réellement');

    await mainNav.getByRole('link', { name: 'Téléchargement', exact: true }).click();
    await expect(page).toHaveURL(/\/telechargement/);
    await expect(page.locator('h1')).toContainText('Télécharger Factura');

    await mainNav.getByRole('link', { name: 'Changelog', exact: true }).click();
    await expect(page).toHaveURL(/\/changelog/);
    await expect(page.locator('h1')).toContainText('Changelog');

    await mainNav.getByRole('link', { name: 'Assistance', exact: true }).click();
    await expect(page).toHaveURL(/\/assistance/);
    await expect(page.locator('h1')).toContainText('Assistance');
  });
});
