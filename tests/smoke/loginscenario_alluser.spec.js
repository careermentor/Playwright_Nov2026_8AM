import { test, expect } from '@playwright/test'; 
import { LoginPage } from '../../pages/LoginPage';
import alluser from '../../testdata/alluser.json';

for(const users of alluser)
{
test(`login with valid credentials ${users.userid}`, async ({ page }) => 
{
   await page.goto("https://www.saucedemo.com/");

    const login = new LoginPage(page);

    await login.loginToApplication(users.username,users.password);


   

})

}