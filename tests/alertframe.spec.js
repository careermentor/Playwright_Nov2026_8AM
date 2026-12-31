
import { test, expect } from '@playwright/test'; 


test.skip('Alert confirmation', async ({ page }) => 
  {
  await page.goto("https://the-internet.herokuapp.com/javascript_alerts");  


  page.on('dialog', dialog => dialog.accept());

 // page.on('dialog', dialog => dialog.dismiss());

  await page.getByText("Click for JS Confirm").click();

});


test.skip('Frame Handling', async ({ page }) => 
  {
  await page.goto("https://the-internet.herokuapp.com/iframe");  

    const maincontent = await page.getByText("An iFrame containing the TinyMCE WYSIWYG Editor").textContent();

    console.log(maincontent);

     const childcontent = await page.getByText("Your content goes here.").textContent();

    console.log(childcontent);

    

  });

  test('Frame Handling demo QA', async ({ page }) => 
  {
  await page.goto("https://demoqa.com/frames");  

    const maincontent = await page.locator("//h1[text()='Frames']").textContent();

    console.log(maincontent);

   // const frame1 = page.frameLocator("#frame1");
   // const childcontent1 = await frame1.locator("//h1[text()='This is a sample page']").textContent();

const childcontent = page.frameLocator("#frame1").locator("//h1[text()='This is a sample page']").textContent();

    console.log(childcontent);

    

  });
