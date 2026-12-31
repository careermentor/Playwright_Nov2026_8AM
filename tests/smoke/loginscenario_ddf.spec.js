import { test, expect } from '@playwright/test'; 
import { LoginPage } from '../../pages/LoginPage';
import abc from '../../testdata/user.json';

test('login with valid credentials', async ({ page }) => 
{
   await page.goto("https://www.saucedemo.com/");

    const login = new LoginPage(page);

    await login.loginToApplication(abc.username,abc.password);


});

