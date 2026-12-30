import {Locator , Page , expect} from "@playwright/test";
import { basePage } from "../Utils/basePage";
import testdata from "../testdata/testdata.json"


export class LoginPage extends basePage{

    

    readonly email : Locator;
    readonly password : Locator;
    readonly loginBtn : Locator;

    constructor(page:Page){
        super(page);
        this.email = page.locator("#userEmail");
        this.password = page.locator("#userPassword");
        this.loginBtn = page.getByRole("button",{name:"login"});
    }

    async Login(){
        const logindata = testdata.login;
        await super.open();
        await this.email.fill(logindata.email);
        await this.password.fill(logindata.password);
    }

    async submit(){
        await this.loginBtn.click();
        await expect(this.loginBtn.page()).toHaveURL(/dashboard/)
    }

}