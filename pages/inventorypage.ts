import { expect, Locator, Page } from "@playwright/test";

// This class represents the Inventory Page of the application
export class InventoryPage {
    page : Page;
    title : Locator;
    allProducts : Locator;
    cartIcon : Locator;
    cartBadge : Locator;
    menuButton : Locator;
    logOutlink : Locator;

    constructor(page : Page) {
        this.page = page;
        this.title = page.locator('.title');
        this.allProducts = page.locator('.inventory_item');
        this.cartIcon = page.locator('.shopping_cart_link');
        this.cartBadge = page.locator('.shopping_cart_badge');
        this.menuButton = page.locator('#react-burger-menu-btn');
        this.logOutlink = page.locator('#logout_sidebar_link');
    }

    // check the user is really on product page
    async checkpageIsopen() {
        await expect(this.title).toHaveText('Products');
    }

    // find the product by its name and clck on add to cart
    async addProductToCart(productName : string) {
        const product = this.allProducts.filter({ hasText: productName });
        await product.getByRole('button' , { name: 'Add to cart' }).click();
    }

    // the small red number icon on carticon
    async checkcartnumber (number : number) {
        await expect(this.cartBadge).toHaveText(String(number));
    } 

    async opencart() {
        await this.cartIcon.click();
    }

    async logout() {
        await this.menuButton.click();
        await this.logOutlink.click();
    }
}
