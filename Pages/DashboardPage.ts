import { Locator, Page , expect} from "@playwright/test";

export class DashboardPage{


    private page : Page;
    readonly card : Locator

    constructor( page:Page){
        this.page = page;
        this.card = page.locator("button[routerlink='/dashboard/cart']");
    }

    private productcard(productName:string){
        return this.page.locator(".card-body").filter({hasText:productName});
    }
    async open(){
        await this.page.goto("https://rahulshettyacademy.com/client/#/dashboard/dash");
    }
    async addProductToCart(productName:string){
        const product = this.productcard(productName).getByRole("button", {name:/Add To Cart/});
        await product.click();

       await  expect(this.card).toContainText(" Cart 1 ");
        await this.card.click();
    }
    
}