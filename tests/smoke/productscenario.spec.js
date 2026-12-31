import { test, expect } from '@playwright/test'; 
import { LoginPage } from '../../pages/LoginPage';
import { ProductPage } from '../../pages/ProductPage';

test('Add backpack product into cart', async ({ page }) => 
{
   await page.goto("https://www.saucedemo.com/");

    const login = new LoginPage(page);
    await login.loginToApplication("standard_user","secret_sauce");

    const product = new ProductPage(page);
    await product.ProductOrder();



});
