import { Locator , Page } from "@playwright/test";

export class CartPage{

    private page : Page

    readonly checkoutBtn : Locator;

    constructor (page:Page){
        this.page = page;
        this.checkoutBtn = page.getByRole("button", {name: "Checkout"});
    }


    async checkout(){
        await this.checkoutBtn.click();
    }
}