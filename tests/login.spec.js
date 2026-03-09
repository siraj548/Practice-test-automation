const { test, expect } = require('@playwright/test');

const TEST_URL = 'https://practicetestautomation.com/practice-test-login/';
const VALID_USERNAME = 'student';
const VALID_PASSWORD = 'Password123';

test.describe('Login Page Tests', () => {
  
  test('Test Case 1: Positive LogIn test - Valid credentials', async ({ page }) => {
    // Open page
    await page.goto(TEST_URL);
    
    // Verify page loaded
    await expect(page).toHaveURL(TEST_URL);
    
    // Type username 'student' into Username field
    await page.fill('#username', VALID_USERNAME);
    
    // Type password 'Password123' into Password field
    await page.fill('#password', VALID_PASSWORD);
    
    // Push Submit button
    await page.click('#submit');
    
    // Wait for the success page to load
    await page.waitForURL(/practicetestautomation\.com\/logged-in-successfully\//);
    
    // Verify new page URL contains practicetestautomation.com/logged-in-successfully/
    await expect(page).toHaveURL(/practicetestautomation\.com\/logged-in-successfully\//);
    
    // Verify new page contains expected text ('Congratulations' or 'successfully logged in')
    const pageContent = await page.textContent('body');
    const hasExpectedText = pageContent.includes('Congratulations') || pageContent.includes('successfully logged in');
    expect(hasExpectedText).toBeTruthy();
    
    // Verify button Log out is displayed on the new page
    const logoutButton = page.locator('a:has-text("Log out")');
    await expect(logoutButton).toBeVisible();
    
    console.log('✅ Test Case 1 Passed: Positive LogIn test');
  });

  test('Test Case 2: Negative username test - Invalid username', async ({ page }) => {
    // Open page
    await page.goto(TEST_URL);
    
    // Verify page loaded
    await expect(page).toHaveURL(TEST_URL);
    
    // Type username 'incorrectUser' into Username field
    await page.fill('#username', 'incorrectUser');
    
    // Type password 'Password123' into Password field
    await page.fill('#password', VALID_PASSWORD);
    
    // Push Submit button
    await page.click('#submit');
    
    // Wait for error message to appear
    await page.waitForTimeout(1000);
    
    // Verify error message is displayed
    const errorMessage = page.locator('[class*="error"]');
    const errorVisibility = await errorMessage.isVisible().catch(() => false);
    
    // Alternative: Check for visible error text
    const hasErrorMessage = await page.locator('text=Your username is invalid!').isVisible().catch(() => false);
    
    if (!errorVisibility && !hasErrorMessage) {
      // Try to find any error or validation message
      const pageContent = await page.textContent('body');
      expect(pageContent).toContain('Your username is invalid!');
    } else {
      // Verify error message text is 'Your username is invalid!'
      const errorText = page.locator('text=Your username is invalid!');
      await expect(errorText).toBeVisible();
    }
    
    console.log('✅ Test Case 2 Passed: Negative username test');
  });

  test('Test Case 3: Negative password test - Invalid password', async ({ page }) => {
    // Open page
    await page.goto(TEST_URL);
    
    // Verify page loaded
    await expect(page).toHaveURL(TEST_URL);
    
    // Type username 'student' into Username field
    await page.fill('#username', VALID_USERNAME);
    
    // Type password 'incorrectPassword' into Password field
    await page.fill('#password', 'incorrectPassword');
    
    // Push Submit button
    await page.click('#submit');
    
    // Wait for error message to appear
    await page.waitForTimeout(1000);
    
    // Verify error message is displayed
    const errorMessage = page.locator('[class*="error"]');
    const errorVisibility = await errorMessage.isVisible().catch(() => false);
    
    // Alternative: Check for visible error text
    const hasErrorMessage = await page.locator('text=Your password is invalid!').isVisible().catch(() => false);
    
    if (!errorVisibility && !hasErrorMessage) {
      // Try to find any error or validation message
      const pageContent = await page.textContent('body');
      expect(pageContent).toContain('Your password is invalid!');
    } else {
      // Verify error message text is 'Your password is invalid!'
      const errorText = page.locator('text=Your password is invalid!');
      await expect(errorText).toBeVisible();
    }
    
    console.log('✅ Test Case 3 Passed: Negative password test');
  });
});
