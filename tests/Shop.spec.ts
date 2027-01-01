import { test } from "../fixtures/tests";
import fs from "fs";
import path from "path";

test.use({
    launchOptions: {slowMo: 1200}
})

type clientEcommerce = {
    userEmail:string;
    userPassword: string;
    productName: string;
}
const datapath = path.join(process.cwd(),"testdata/API.json");
const tests:clientEcommerce[] = JSON.parse(fs.readFileSync(datapath,"utf-8"));

for(const {productName , userEmail , userPassword} of tests){

test(`API Login + add "${productName}" for ${userEmail}`, async ({page, shop }) => {
 
     const token = await shop.authApi.login({userEmail, userPassword});
    await shop.tokenHelper.inject(page,token);
   

    await shop.dashboard.open();
        await shop.dashboard.addProductToCart(productName);
        await shop.cart.checkout();
})}