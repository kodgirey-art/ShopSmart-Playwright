import { expect, type Locator, type Page } from "@playwright/test";

export class LoginPage {
    readonly username : Locator;
    readonly password : Locator;
    readonly loginButton : Locator;
    readonly errorMessage : Locator;

    constructor( private readonly page: Page) {
        this.username = page.locator('#user-name');
        this.password = page.locator('#password');
        this.loginButton = page.locator('#login-button');
        this.errorMessage = page.locator('[data-test="error"]');
    }

    // open the website
    async open() {
        await this.page.goto('https://www.saucedemo.com/');
    }

    // type username and password and click on login button
    async login(username: string, password: string) {
        await this.username.fill(username);
        await this.password.fill(password);
        await this.loginButton.click();
    }

    // check if error message is visible
    async checkErrorMessage(text : string) {
        await expect(this.errorMessage).toContainText(text);
    }
}