
import { test, expect } from '@playwright/test'; 


test('login with valid credentials', async ({ page }) => 
  {
  await page.goto("https://mail.rediff.com/cgi-bin/login.cgi",{timeout:300000});   //playwright going to auto wait for next 30 secs to load this website

  await expect(page).toHaveURL(/login/,{timeout:45000});
    
  await page.locator("[id='login1']").fill("testuser");

  await page.locator("[name='passwd']").fill("pass234",{timeout:50000});

    await page.locator("#remember").isChecked();  //upto 30 secs by default 

  await page.locator("#remember").uncheck({timeout:45000});

  await page.getByText("Log In").click();

  await page.keyboard.press('Enter');

  //await page.locator("#login1").waitFor({timeout:45000});

});


test('register with valid data', async ({ page }) => 
  {
  await page.goto("https://mail.rediff.com/cgi-bin/login.cgi");   //playwright going to auto wait for next 30 secs to load this website

  await expect(page).toHaveURL(/login/);
    
  await page.getByText("Get a new Rediffmail ID").click();

  await expect(page).toHaveURL(/register/);

  expect("Rediffmail Free Unlimited Storage").toBe(await page.title());

   const full_name_textfield = page.getByPlaceholder("Enter your full name"); 

   const text_field = await full_name_textfield.getAttribute("placeholder");
   
    console.log(text_field);  //Enter your full name

    expect("Enter your full name").toBe(text_field);

  await full_name_textfield.fill("John Seo");

  //await page.getByPlaceholder("Enter your full name").clear();

  //await page.locator("//label[text()='Female']").check();

  const dob_month = page.locator("[class='middle month']");
  //await dob_month.selectOption(2);  //Feb

  //await dob_month.selectOption("05"); //May  //values

  await dob_month.selectOption({label:"SEP"});

  //await dob_month.selectOption("SEP");

});
