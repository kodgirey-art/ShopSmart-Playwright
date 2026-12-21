import { test, expect } from '@playwright/test';

// Test 1: Get the product list
test('get the product list and check the number of products', async ({ request }) => {

    const response = await request.get('https://fakestoreapi.com/products');

    expect(response.status()).toBe(200);

    const data = await response.json();

    expect(data.length).toBeGreaterThan(0);
});

// Test 2: Get one product
test('API: get one product', async ({ request }) => {

    const response = await request.get('https://fakestoreapi.com/products/1');

    expect(response.status()).toBe(200);

    const product = await response.json();

    expect(product.id).toBe(1);
});