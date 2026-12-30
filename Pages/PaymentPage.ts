import { expect, Locator , Page } from "@playwright/test";
import testdata from "../testdata/testdata.json"


export class PaymentPage{

    private page: Page;
    readonly CreditCardNumber : Locator;
    readonly cvvCode          : Locator;
    readonly name             : Locator;
    readonly coupon           : Locator;
    readonly country          : Locator;
    readonly suggCountry      : Locator;
    readonly placeorder       : Locator;

    constructor (page:Page){
        this.page = page;
        this.CreditCardNumber = page.locator("input").first();
        this.cvvCode          = page.locator(".field").filter({hasText:/cvv/}).locator("input");
        this.name             = page.locator(".field").filter({hasText:/name/}).locator("input");
        this.coupon           = page.locator(".field").filter({hasText:/coupon/}).locator("input");
        this.country          = page.getByPlaceholder("Select Country");
        this.suggCountry      = page.locator(".ta-results").filter({hasText:testdata.payment.suggcountry});
        this.placeorder       = page.getByRole("link" , {name: /Place Order/});
    }

    async payment(){
        const payment = testdata.payment;
        await this.CreditCardNumber.fill(payment.CreditCardNumber);
        await this.cvvCode.fill(payment.Cvv);
        await this.name.fill(payment.name);
        await this.coupon.fill(payment.coupon);

        await this.country.pressSequentially(payment.country);
        await this.suggCountry.click();
        await this.placeorder.click();

        expect (this.page.locator("h1")).toContainText(" Thankyou for the order. ")

    }
}