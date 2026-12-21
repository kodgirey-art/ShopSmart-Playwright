import { test } from '@playwright/test';
import {LoginPage} from '../pages/loginpage';
import {InventoryPage} from '../pages/inventorypage';
import { CartPage } from '../pages/cartpage';
import users from '../test-data/users.json';
import {BACKPACK , BACKLIGHT} from '../utiles/helper';

// before each test : site open and login
test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.open();
    await loginPage.login(users.validUser.username, users.validUser.Password);
});

// Test 1 : add one product to cart
test('add one product to cart', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);

    await inventoryPage.addProductToCart(BACKPACK);
    await inventoryPage.checkcartnumber(1);

    await inventoryPage.opencart();
    await cartPage.checkpageIsopen();
    await cartPage.checkProductInCart(BACKPACK);
});

// Test 2 : add two products to cart
test('add two products to cart', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);

    await inventoryPage.addProductToCart(BACKPACK);
    await inventoryPage.addProductToCart(BACKLIGHT);
    await inventoryPage.checkcartnumber(2);

    await inventoryPage.opencart();
    await cartPage.checkproductsInCart(2);
});

// remove product from cart
test('remove product from cart', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);

    await inventoryPage.addProductToCart(BACKPACK);
    await inventoryPage.opencart();
    await cartPage.removeProduct(BACKPACK);

    await cartPage.checkproductsInCart(0);

});