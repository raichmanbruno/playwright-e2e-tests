import { test, expect } from '@playwright/test';

test('user can search and navigate to Forms docs', async ({ page }) => {
    await page.goto('https://playwright.dev/'); //abre la pagina de playwright
    await expect(page).toHaveTitle(/Playwright/); //comprueba que la pagina tiene el titulo playwright para saber que es la correcta

    await page.getByRole('link', { name: 'Docs' }).click(); //hace click en el link Docs
    await expect(page).toHaveURL(/docs/); //comprueba que la URL de la pagina ha cambiado a Docs

    const searchButton = page.getByRole('button', { name: /search/i });//Declaro el search button
    await expect(searchButton).toBeVisible(); //Comprueba que el boton search está disponible
    await searchButton.click(); //hace click en el botón search

    const searchBox = page.getByRole('searchbox', { name: 'Search' });//Declaro el searchbox
    await expect(searchBox).toBeVisible();//Comprueba que el searchbox search está disponible
    await searchBox.fill('Forms'); //Escribe forms en el buscador, no hace falta click porque fill ya enfoca el searchbox

    const formsLink = page.getByRole('link', { name: 'Forms', exact: true }); //Declaro el link Forms
    await expect(formsLink).toBeVisible(); //Verifica que el link Forms está disponible
    await formsLink.click(); //Hace click en Forms

    await expect(page.getByRole('heading', { name: 'Forms' })).toBeVisible(); //Comprueba que existe la cabecera Forms y por tanto estamos en la página correcta

    await page.goBack(); //Vuelve a la página de atrás
    await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible(); //Comprueba que existe la cabecera Installation y por tanto estamos en la página correcta

    await page.goForward();//Vuelve para adelante
    await expect(page.getByRole('heading', { name: 'Forms' })).toBeVisible(); //Comprueba que existe la cabecera Forms y por tanto estamos en la página correcta
});