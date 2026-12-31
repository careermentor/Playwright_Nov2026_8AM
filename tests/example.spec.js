// @ts-check
import { test, expect } from '@playwright/test'; //object destructering

//JS - single, double quote

test('has title', async ({ page }) => 
  {
  await page.goto("https://playwright.dev/");   //playwright going to auto wait for next 30 secs to load this website
    

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);  //wait till 30 secs to check whether this title of the website contains "Playwright""
});

test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});
