import{Page} from "@playwright/test";

export class basePage{

    static URL = "https://rahulshettyacademy.com/client/#/auth/login";
    constructor(private page:Page){}

    async open(){
        await this.page.goto(basePage.URL);
    }

    
}