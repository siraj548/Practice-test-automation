// @ts-check
/*\\ import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});

test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});*/
// @ts-check

const { test, expect } = require('@playwright/test');

// Disabled: This is an example test. Focus on login.spec.js for actual test cases.
// test('navigate to example.com and verifies heading and url',  async ({page}) => {
//     // Navigate to example.com
//     await page.goto('https://cxpfield-stg2.dev-nwfbr.com/authentication/login');
//
//     await expect(page).toHaveURL('https://cxpfield-stg2.dev-nwfbr.com/authentication/login');
//     // Verify the heading text
//     const heading = page.locator('h1');
//     await expect(heading).toHaveText('Welcome to CXP Field');
// });
