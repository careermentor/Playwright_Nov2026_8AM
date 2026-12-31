export class ProductPage
{
    constructor(page)
    {
        this.page=page;
        //this.product_saucelab_backpack = page.getByText("Sauce Labs Backpack");
        this.product_saucelab_backpack = page.locator("//div[text()='Sauce Labs Backpack']");
        this.product_saucelab_backpack_addtocart = page.locator("#add-to-cart");
        this.shopping_cart_link = page.locator(".shopping_cart_link");
    }

    async ProductOrder()
    {
       await this.product_saucelab_backpack.click();
       await this.product_saucelab_backpack_addtocart.click();
       await this.shopping_cart_link.click();
    }

}