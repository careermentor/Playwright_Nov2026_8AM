
import { test, expect } from '@playwright/test'; 

test.describe.configure({ mode: 'parallel' });

test('two isolated windows', async ({ browser }) => 
  {
  
    const newcontext1 = await browser.newContext();

    const newcontext2 = await browser.newContext();

    const page1 = await newcontext1.newPage();

    const page2 = await newcontext2.newPage();
  
    await page1.goto("https://mail.rediff.com/cgi-bin/login.cgi");   

    await page2.goto("https://www.mphasis.com/home.html");

});

test('handle multipe tab', async ({ browser }) => 
  {
  
    const context1 = await browser.newContext();
    const page1 = await context1.newPage();

    await page1.goto("https://www.mphasis.com/home.html");

    console.log(await page1.title());

   const [page2] = await Promise.all([context1.waitForEvent('page'),page1.locator("//a[text()='Careers']").click()]);

    console.log(await page2.title());

});
