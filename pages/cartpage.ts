import {Page , Locator, expect} from "@playwright/test";

// this class is cart page
export class CartPage {
    page : Page ;
    title : Locator ;
    cartItems : Locator ;

    constructor(page : Page) {
        this.page = page ;
        this.title = page.locator('.title');
        this.cartItems = page.locator('.cart_item');
    }

    // check the user is really on cart page
    async checkpageIsopen() {
        await expect(this.title).toHaveText('Your Cart');
    }

    // check product you added in cart it was inside the cart
    async checkProductInCart(productName : string) {
        const product = this.cartItems.filter({ hasText: productName });
        await expect(product).toBeVisible();
    }

    // check how many product in cart
    async checkproductsInCart(number : number) {
        await expect(this.cartItems).toHaveCount(number);
    }

    // click for remove one product from cart
    async removeProduct(productName : string) {
        const product = this.cartItems.filter({ hasText: productName });
        await product.getByRole('button' , { name: 'Remove' }).click();

    }
}
