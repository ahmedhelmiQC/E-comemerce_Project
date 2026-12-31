import { test, testData } from "../fixtures/tests";
test.use({
    launchOptions: {slowMo: 800}
})



for (const productName of testData.products)
{
test(`user login and add ${productName} to cart`, async ({ shop }) => {

    await shop.dashboard.addProductToCart(productName);

    await shop.cart.checkout();
})}