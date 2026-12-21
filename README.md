# ShopSmart-Playwright

## Project Overview

ShopSmart-Playwright is a web application automation testing project developed using **Playwright with TypeScript**.

The project focuses on automating important software testing scenarios, including UI testing and API testing.

- **UI Testing:** SauceDemo application
- **API Testing:** Fake Store API
- **Automation Framework:** Playwright
- **Programming Language:** TypeScript

This project demonstrates practical knowledge of automation testing, test case design, Page Object Model (POM), API validation, and test reporting.

## Key Features

- Automated login functionality testing.
- Positive and negative login test scenarios.
- Shopping cart functionality testing.
- API response status validation.
- Product data validation.
- Page Object Model (POM) implementation.
- Cross-browser testing using Chromium, Firefox, and WebKit.
- HTML test report generation.

## Technologies Used

- Playwright
- TypeScript
- Node.js
- Visual Studio Code
- Git and GitHub
- SauceDemo
- Fake Store API

## Project Structure

```text
ShopSmart-Playwright/
│
├── .github/
│   └── workflows/
│
├── pages/
│   ├── cartpage.ts
│   ├── inventorypage.ts
│   └── loginpage.ts
│
├── tests/
│   ├── login.spec.ts
│   ├── cart.spec.ts
│   └── api.spec.ts
│
├── test-data/
├── utils/
│   └── helper.ts
│
├── .gitignore
├── playwright.config.ts
├── package.json
├── package-lock.json
└── README.md
```

## Test Scenarios

### 1. Login Testing

- Verify login with valid credentials.
- Verify login with invalid credentials.
- Verify error messages for unsuccessful login.
- Validate successful navigation after login.

### 2. Shopping Cart Testing

- Verify adding products to the cart.
- Verify cart item details.
- Verify removing products from the cart.
- Validate cart functionality.

### 3. API Testing

- Verify product list API response.
- Validate product list data.
- Verify individual product API response.
- Validate product ID and response status.

## How to Run the Project

### 1. Clone the Repository

```bash
git clone https://github.com/kodgirey-art/ShopSmart-Playwright.git
```

### 2. Navigate to Project Folder

```bash
cd ShopSmart-Playwright
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Install Playwright Browsers

```bash
npx playwright install
```

### 5. Run All Tests

```bash
npx playwright test
```

### 6. Run Specific Test Files

**Login Tests**

```bash
npx playwright test tests/login.spec.ts
```

**Cart Tests**

```bash
npx playwright test tests/cart.spec.ts
```

**API Tests**

```bash
npx playwright test tests/api.spec.ts
```

### 7. Generate and View HTML Report

```bash
npx playwright test --reporter=html
```

```bash
npx playwright show-report
```

## Test Execution Results

| Metric | Result |
|---|---:|
| Total Test Cases | 24 |
| Passed | 24 |
| Failed | 0 |
| Skipped | 0 |

All 24 test cases passed successfully in the recorded test execution.

*Note: Test results may vary depending on the application and execution environment.*

## Author

Created as a Software Testing Automation Portfolio Project.

**GitHub Repository:**  
https://github.com/kodgirey-art/ShopSmart-Playwright