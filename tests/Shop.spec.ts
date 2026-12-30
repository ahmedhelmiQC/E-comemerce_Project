import { from } from "node:stream/iter";
import{test, Page} from "@playwright/test";

import { LoginPage } from "../Pages/LoginPage";
import { DashboardPage } from "../Pages/DashboardPage";
import { CartPage } from "../Pages/CartPage";
import testdata from "../testdata/testdata.json"

test.use({
    launchOptions: {slowMo: 800}
})
for(const productName of testdata.products)
{
test(`user login and add ${productName} to cart`, async ({page})=>{
    const loginpage = new LoginPage(page);
    const dashboard = new DashboardPage(page);
    const cartpage = new CartPage(page);

    await loginpage.Login();
    await loginpage.submit();

    await dashboard.addProductToCart(productName);

    await cartpage.checkout();
})}