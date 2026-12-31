
import { test, expect } from '@playwright/test'; 


test.skip('Calendar with text', async ({ page }) => 
  {
  await page.goto("https://practice-automation.com/calendars/");   //playwright going to auto wait for next 30 secs to load this website

  await page.locator("//input[contains(@name,'selectorenteradate')]").fill("2014-05-01");

  await page.locator("//button[contains(@aria-label,'Thu May 01 2014')]").click();

});

test('Calendar with icon', async ({ page }) => 
  {
  await page.goto("https://www.agoda.com/");   //playwright going to auto wait for next 30 secs to load this website

  await page.locator("[data-selenium='checkInText']").click();

  await page.locator("[data-selenium-date='2027-01-02']").click();

  await page.locator("[data-selenium-date='2027-01-03']").click();

});
