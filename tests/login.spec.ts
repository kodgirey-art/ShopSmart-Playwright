import { test } from '@playwright/test';
import { LoginPage } from '../pages/loginpage';
import { InventoryPage } from '../pages/inventorypage';
import users from '../test-data/users.json';

// Test 1 : correct login with valid username and password
test(' login with correct valid user', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.open();
    await loginPage.login(users.validUser.username, users.validUser.Password);
});

// Test 2 : Wrong username and password login
test('Login with wrong username and password', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.open();
    await loginPage.login(users.invalidUser.username, users.invalidUser.Password);
    await loginPage.checkErrorMessage('do not match any user');

});

// Test 3 : Login then logout
test('logout works ', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.open();
    await loginPage.login(users.validUser.username, users.validUser.Password);
    await inventoryPage.logout();

    // after logout login button is visible again
    await loginPage.loginButton.waitFor();
});