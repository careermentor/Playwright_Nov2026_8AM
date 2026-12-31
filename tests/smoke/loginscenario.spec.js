import { test, expect } from '@playwright/test'; 
import { LoginPage } from '../../pages/LoginPage';

test('login with valid credentials', async ({ page }) => 
{
   await page.goto("https://www.saucedemo.com/");

    const login = new LoginPage(page);

    await login.loginToApplication("standard_user","secret_sauce");


});

test('login with locked out credentials', async ({ page }) => 
{
   await page.goto("https://www.saucedemo.com/");

    const login = new LoginPage(page);

    await login.loginToApplication("locked_out_user","secret_sauce");


});