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
    import { AuthApi } from "../API/AuthApi";
    import { TokenHelper } from "../Utils/ApiHelper";

    // import testdata from "../testdata/testdata.json";


    export type Shop = {
        login    : LoginPage;
        dashboard: DashboardPage;
        cart     : CartPage;
        payment  : PaymentPage;
        data     : TestData;
        credentials: { userEmail: string; userPassword: string; BASE_URL: string };
        authApi: AuthApi;
        tokenHelper: typeof TokenHelper;

    }

    export type TestData = {
        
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

    export const readCredentials = (): Shop["credentials"] => {
        const userEmail = process.env.EMAIL;
        const userPassword = process.env.PASSWORD;
        const BASE_URL = process.env.BASE_URL;

        if (!userEmail || !userPassword || !BASE_URL){
            throw new Error('Set EMAIL, PASSWORD, and BASE_URL in .env before running the shop test.');
            }
            return {userEmail , userPassword, BASE_URL }
        }

    export const test = base.extend<{shop: Shop}>({
        shop : async ({page} , use)=>{
            const credentials = readCredentials();
            const authApi = await AuthApi.create(credentials.BASE_URL);

            try {
                await use({
                    login : new LoginPage(page),
                    dashboard: new DashboardPage(page),
                    cart     : new CartPage(page),
                    payment  : new PaymentPage(page),
                    data     : testData,
                    credentials,
                    authApi,
                    tokenHelper: TokenHelper
                });
            } finally {
                await authApi.dispose();
            }
        }
    })

    export  {expect , Page} from "@playwright/test"; 