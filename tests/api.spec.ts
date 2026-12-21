
import { test, expect } from '@playwright/test';

// Test 1: Get all products
test('API: Get all products', async ({ request }) => {

  // Send GET request to API
  const response = await request.get('https://dummyjson.com/products');

  // Check response status is 200
  expect(response.status()).toBe(200);

  // Convert response into JSON
  const data = await response.json();

  // Check products are available
  expect(data.products.length).toBeGreaterThan(0);

});

// Test 2: Get one product
test('API: Get one product', async ({ request }) => {

  // Send GET request for product ID 1
  const response = await request.get('https://dummyjson.com/products/1');

  // Check response status is 200
  expect(response.status()).toBe(200);

  // Convert response into JSON
  const product = await response.json();

  // Check product ID is 1
  expect(product.id).toBe(1);

  // Check product name is available
  expect(product.title).toBeTruthy();

});
