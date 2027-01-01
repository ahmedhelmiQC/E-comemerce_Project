import { APIRequestContext, request , expect } from "@playwright/test";

type LoginCredentials = {
    userEmail: string;
    userPassword: string;
};
 
export class AuthApi{

    private constructor (private readonly apicontext : APIRequestContext){}

    static async create(baseURL: string):Promise<AuthApi>{
        const apicontext = await request.newContext({ baseURL });
        return new AuthApi(apicontext);
    }

    async login({userEmail, userPassword}: LoginCredentials):Promise<string>{
        const loginResponse = await this.apicontext.post("/api/ecom/auth/login", {
            data: { userEmail, userPassword },
        });

        expect(loginResponse.ok(),`Login Faild For ${userEmail}`).toBeTruthy();
        const loginResponseJeson = await loginResponse.json();

        expect(loginResponseJeson.token, "Login response missing api").toBeTruthy();
         return loginResponseJeson.token as string;
    }
    async dispose():Promise<void>{
        await this.apicontext.dispose();
    }
}