import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://parts.mattel.com/');
  await page.getByRole('button', { name: 'Accept All' }).click();
  await page.getByRole('button', { name: 'Close' }).click();
  await page.getByRole('searchbox', { name: 'Enter your product name or' }).click();
  await page.getByRole('searchbox', { name: 'Enter your product name or' }).fill('HWW25');
  await page.getByRole('link', { name: 'HWW25-Mattel Brick Shop™ Hot' }).click();
  await expect(page.getByRole('strong')).toContainText('HWW25');
  await expect(page.getByRole('link', { name: 'Download' })).toBeVisible();
  
  await page.getByRole('searchbox', { name: 'Search by part number' }).click();
  await page.getByRole('searchbox', { name: 'Search by part number' }).fill('ME76277MD');
  await expect(page.locator('h3')).toContainText('ME76277MD');
  await page.getByRole('button', { name: 'Increase quantity for' }).click();
  await page.getByRole('button', { name: 'Add to Request' }).click();
  await expect(page.getByRole('dialog', { name: 'Your cart' }).locator('h2')).toContainText('Your Request');
  await expect(page.getByRole('dialog', { name: 'Your cart' }).getByRole('strong')).toContainText('HWW25');
  await expect(page.locator('#CartDrawer-Item-1')).toContainText('ME76277MD');
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByRole('complementary')).toContainText('HWW25');
  await expect(page.getByRole('table', { name: 'Shopping cart' }).getByRole('paragraph')).toContainText('ME76277MD');
  await expect(page.getByLabel('$')).toContainText('$0.00');
  await expect(page.getByRole('table', { name: 'Shopping cart' })).toContainText('Free');
  await page.getByRole('textbox', { name: 'Email' }).click();
  await page.getByRole('textbox', { name: 'Email' }).fill('modisantosh@gmail.com');
  await page.getByText('Navigate to Online StoreMattel Parts Store CheckoutContactEmailUsed for your').click();
  await page.getByRole('textbox', { name: 'First name' }).click();
  await page.getByRole('textbox', { name: 'First name' }).fill('Santosh');
  await page.getByRole('textbox', { name: 'Last name' }).click();
  await page.getByRole('textbox', { name: 'Last name' }).fill('Modi');
  await page.getByRole('combobox', { name: 'Address' }).click();
  await page.getByRole('combobox', { name: 'Address' }).fill('Siri Paradise');
  await page.getByRole('textbox', { name: 'City' }).click();
  await page.getByRole('textbox', { name: 'City' }).fill('Miami');
  await page.getByLabel('State').selectOption('FL');
  await page.getByRole('textbox', { name: 'ZIP code' }).click();
  await page.getByRole('textbox', { name: 'ZIP code' }).fill('33024');
  await page.getByRole('checkbox', { name: 'Save this information for' }).check();
  await expect(page.locator('#shipping_methods')).toContainText('3 to 5 business days');
  await page.getByRole('button', { name: 'Choose a date' }).click();
  await page.getByRole('button', { name: 'Show previous month, November' }).click();
  await page.getByRole('button', { name: '10 November' }).click();
  await page.getByRole('button', { name: 'Choose File' }).setInputFiles('/image/CICD Flow.png');
  await page.getByLabel('Reason for request *').selectOption('missing_pieces');
  await page.getByRole('button', { name: 'Complete order' }).click();
  await expect(page.locator('#checkout-main')).toContainText('Thank you, Santosh!');
  await page.getByRole('cell', { name: 'Quantity' }).locator('img').click();
  await expect(page.getByRole('region', { name: 'Your order is confirmed' }).getByRole('heading')).toContainText('Your order is confirmed');
  await expect(page.getByRole('region', { name: 'Your order is confirmed' }).getByRole('paragraph')).toContainText('You’ll receive a confirmation email soon');
  await expect(page.getByRole('region', { name: 'Order details' })).toMatchAriaSnapshot(`
    - heading "Order details" [level=2]
    - heading "Contact information" [level=3]
    - paragraph: modisantosh@gmail.com
    - heading "Shipping address" [level=3]
    - text: /Santosh Modi Siri Paradise Miami FL \\d+ United States/
    - heading "Shipping method" [level=3]
    - paragraph: Standard
    - heading "Billing address" [level=3]
    - text: /Santosh Modi Siri Paradise Miami FL \\d+ United States/
    `);
});