
import { test, expect } from '@playwright/test'; 


test('Product Page', async ({ page }) => 
  {
  await page.goto("https://www.saucedemo.com/");   //playwright going to auto wait for next 30 secs to load this website

  // Enter username
    await page.locator('#user-name').fill('standard_user');

    // Enter password
    await page.locator('#password').fill('secret_sauce');

    // Click Login button

    await page.locator('#login-button').isEnabled();  //true

    expect(true).toBe(await page.locator('#login-button').isEnabled());

    await page.locator('#login-button').click();

    // Verify successful login
    await expect(page).toHaveURL(/inventory.html/);

    expect("https://www.saucedemo.com/inventory.html").toBe(page.url());

    console.log(page.url());

    console.log('Login successful!');

    const products_number = await page.locator("[class='inventory_item_name ']").count();
    console.log(products_number);

    const list_products = await page.locator("[class='inventory_item_name ']").all();

    

    for(const list of list_products)
    {
      console.log(await list.textContent());
    }

    //await list_products[1].click();

    

});
