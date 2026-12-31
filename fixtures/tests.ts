import fs from 'fs';
import path from 'path';
import {test as base} from "@playwright/test";
import dotenv from 'dotenv';

const envPath = path.resolve(__dirname, "..", ".env");
dotenv.config({ path: envPath });


import { LoginPage } from "../Pages/LoginPage";
import { DashboardPage } from "../Pages/DashboardPage";
import { CartPage } from "../Pages/CartPage";
import { PaymentPage} from "../Pages/PaymentPage"
// import testdata from "../testdata/testdata.json";


export type Shop = {
    login    : LoginPage;
    dashboard: DashboardPage;
    cart     : CartPage;
    payment  : PaymentPage;
    data     : TestData;
    credentials: { email: string; password: string };

}

export type TestData = {
    login:{
        email:string;
        password:string
     };
    products:string[];

    payment:{
       CreditCardNumber : string,
        Cvv     : "564",
        name    : string,
        coupon  : string,
        country : string,
        suggcountry :string
    }    
}

const readTestData = (): TestData =>{
    const filePath = path.resolve(__dirname, "../testdata/testdata.json");
    return JSON.parse(fs.readFileSync(filePath , "utf8")) as TestData;

    } ;

export const testData = readTestData();

const readCredentials = (): Shop["credentials"] => {
    const email = process.env.EMAIL;
    const password = process.env.PASSWORD;

    if (!email || !password){
        throw new Error('Set EMAIL and PASSWORD in .env before running the shop test.');
        }
        return {email , password}
    }

export const test = base.extend<{shop: Shop}>({
    shop : async ({page} , use)=>{
        await use({
            login : new LoginPage(page),
            dashboard: new DashboardPage(page),
            cart     : new CartPage(page),
            payment  : new PaymentPage(page),
            data     : testData,
            credentials: readCredentials()
        })
    }
})

export  {expect} from "@playwright/test"; 