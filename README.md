# ShopSmart-Playwright

## Project Overview

ShopSmart-Playwright is an automation testing project developed using Playwright and TypeScript.

This project covers UI automation testing and API testing. It includes test cases for login functionality, shopping cart operations, and product APIs.

The project uses SauceDemo for UI testing and Fake Store API for API testing.

## Technologies Used

- Playwright
- TypeScript
- Node.js
- Visual Studio Code
- Git and GitHub
- Fake Store API

## Project Structure

```text
ShopSmart-Playwright/
│
├── .github/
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
├── playwright-report/
├── test-results/
├── playwright.config.ts
├── package.json
├── package-lock.json
└── README.md
```

## Test Scenarios

### 1. Login Testing
- Verify login with valid credentials.
- Verify login with invalid credentials.
- Verify error message for unsuccessful login.

### 2. Cart Testing
- Verify adding products to the cart.
- Verify cart item details.
- Verify removing products from the cart.

### 3. API Testing
- Verify product list API response.
- Verify product list contains products.
- Verify individual product API response.
- Verify product ID.

## How to Run Tests

### Install Dependencies

```bash
npm install
```

### Run All Tests

```bash
npx playwright test
```

### Run Login Tests

```bash
npx playwright test tests/login.spec.ts
```

### Run Cart Tests


```bash
npx playwright test tests/cart.spec.ts
```

### Run API Tests

```bash
npx playwright test tests/api.spec.ts
```

### Generate HTML Report

```bash
npx playwright test --reporter=html
```

### Open HTML Report

```bash
npx playwright show-report
```

## Test Execution Results

- Total Test Cases: 24
- Passed: 24
- Failed: 0
- Skipped: 0

All 24 test cases passed successfully.

## Author

Created as a Software Testing Automation Portfolio Project.