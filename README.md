# Practice Test Automation

Automated testing for practice login functionality using Playwright Test framework.

## Overview

This project contains automated test cases for validating login functionality with the following test scenarios:
- **Test Case 1**: Positive login test with valid credentials
- **Test Case 2**: Negative test with invalid username
- **Test Case 3**: Negative test with invalid password

## Test Application

- **URL**: https://practicetestautomation.com/practice-test-login/
- **Valid Username**: student
- **Valid Password**: Password123

## Prerequisites

- Node.js (v14 or higher)
- npm (v6 or higher)

## Installation

1. Clone the repository:
```bash
git clone https://github.com/siraj548/Practice-test-automation.git
cd Practice-test-automation
```

2. Install dependencies:
```bash
npm install
```

3. Install Playwright browsers:
```bash
npx playwright install
```

## Project Structure

```
├── tests/
│   ├── login.spec.js          # Login test cases
│   └── example.spec.js        # Example test file
├── playwright-report/          # HTML test reports
├── test-results/               # Test execution results
├── playwright.config.js        # Playwright configuration
├── package.json                # Project dependencies
└── README.md                   # This file
```

## Test Cases

### Test Case 1: Positive LogIn Test
**Objective**: Verify successful login with valid credentials

**Steps**:
1. Open login page
2. Enter username: `student`
3. Enter password: `Password123`
4. Click Submit button
5. Verify URL contains `/logged-in-successfully/`
6. Verify page displays success message (Congratulations or successfully logged in)
7. Verify Logout button is visible

**Expected Result**: ✅ PASS

### Test Case 2: Negative Username Test
**Objective**: Verify error message when invalid username is provided

**Steps**:
1. Open login page
2. Enter username: `incorrectUser`
3. Enter password: `Password123`
4. Click Submit button
5. Verify error message is displayed
6. Verify error message text is "Your username is invalid!"

**Expected Result**: ✅ PASS

### Test Case 3: Negative Password Test
**Objective**: Verify error message when invalid password is provided

**Steps**:
1. Open login page
2. Enter username: `student`
3. Enter password: `incorrectPassword`
4. Click Submit button
5. Verify error message is displayed
6. Verify error message text is "Your password is invalid!"

**Expected Result**: ✅ PASS

## Running Tests

### Run all tests
```bash
npm test
```

### Run tests in headed mode (see browser window)
```bash
npm run test:headed
```

### Run specific test file
```bash
npx playwright test tests/login.spec.js
```

### Run tests in debug mode
```bash
npx playwright test --debug
```

## Test Reports

After running tests, an HTML report is generated at:
```
playwright-report/index.html
```

View the report by running:
```bash
npx playwright show-report
```

## Technologies Used

- **Playwright Test**: v1.58.2 - Web automation and testing framework
- **Node.js**: JavaScript runtime
- **npm**: Package manager

## Browser Support

- ✅ Chromium
- ✅ Firefox
- ⚠️ WebKit (optional)

## Features

- ✅ Comprehensive test coverage for login functionality
- ✅ Positive and negative test cases
- ✅ Detailed HTML test reports
- ✅ Parallel test execution
- ✅ Multi-browser testing support
- ✅ Error screenshots and traces

## Test Results

All test cases are passing successfully:
- ✅ Test Case 1: Positive LogIn test - PASS
- ✅ Test Case 2: Negative username test - PASS
- ✅ Test Case 3: Negative password test - PASS

## Configuration

The `playwright.config.js` file contains:
- Test directory: `./tests`
- Reporter: HTML
- Retry policy: 0 retries (2 retries on CI)
- Parallel execution: Enabled
- Trace: Enabled on first retry

## Troubleshooting

If you encounter issues:

1. **Browser installation error**:
   ```bash
   npx playwright install
   ```

2. **Test timeout**:
   - Check internet connection
   - Verify the website is accessible
   - Increase timeout in playwright.config.js

3. **Element not found**:
   - Verify selectors are correct
   - Check if the page has loaded completely
   - Use `--debug` mode to inspect elements

## Author

Created as part of practice test automation suite.

## License

ISC

## Repository

https://github.com/siraj548/Practice-test-automation

## Contributing

Feel free to fork, modify, and submit pull requests with improvements.
