import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://parts.mattel.com/');
  await page.getByRole('button', { name: 'Accept All' }).click();
  await page.getByRole('button', { name: 'Close' }).click();
  await page.getByRole('searchbox', { name: 'Enter your product name or' }).click();
  await page.getByRole('searchbox', { name: 'Enter your product name or' }).fill('HWW25');
  await page.getByRole('button', { name: 'Search' }).click();
   await page.getByRole('link', { name: 'HWW25-Mattel Brick Shop™ Hot' }).click();

  await page.getByPlaceholder("Search by part number").fill("AS-HWW25-42");

  await page.getByRole('button', { name: 'Increase quantity for AS-HWW25-42' }).click();
  await page.locator("//button[text()='Add to Request']").click();
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.locator("//span[text()='HWW25']")).toContainText('HWW25');
  await page.getByText('AS-HWW25-').click();
  await page.getByText('AS-HWW25-').click();
  await page.getByText('AS-HWW25-').click();
  await page.getByText('$', { exact: true }).click();
  await expect(page.locator('#contact')).toContainText('Contact');
  await page.getByRole('textbox', { name: 'Email' }).click();
  await page.getByRole('textbox', { name: 'Email' }).fill('modisantosh@gmail.com');
  await page.locator('select[name="countryCode"]').selectOption('US');
  await page.getByRole('textbox', { name: 'First name' }).click();
  await page.getByRole('textbox', { name: 'First name' }).fill('Santosh');
  await page.getByRole('textbox', { name: 'Last name' }).click();
  await page.getByRole('textbox', { name: 'Last name' }).fill('Modi');
  await page.getByRole('combobox', { name: 'Address' }).click();
  await page.getByRole('combobox', { name: 'Address' }).fill('G2, Apartment Suits');
  await page.getByRole('textbox', { name: 'Apartment, suite, etc. (' }).click();
  await page.getByRole('textbox', { name: 'postalCode' }).click();
  await page.getByRole('textbox', { name: 'postalCode' }).fill('19605');
  await page.getByRole('textbox', { name: 'City' }).click();
  await page.getByRole('textbox', { name: 'City' }).fill('ABC');
  await page.getByRole('checkbox', { name: 'Save this information for' }).check();
  //await expect(page.locator('#shippingAddressForm')).toContainText('postal code for Belgium');
  await page.getByRole('button', { name: 'Choose a date' }).click();
  await page.getByRole('button', { name: 'Show previous month, November' }).click();
  await page.getByRole('button', { name: '12 November' }).click();
  await page.getByRole('button', { name: 'Choose a date' }).click();
  await page.locator('input[type="file"]').setInputFiles('tests/image/CICD Flow.png');
  await page.getByLabel('Reason for request *').selectOption('missing_pieces');
  await expect(page.getByRole('region', { name: 'Payment' }).locator('section')).toContainText('Your order is free. No payment is required.');
  await page.getByRole('button', { name: 'Complete order' }).click();
});