import { expect } from "@playwright/test";
import { MESSAGES } from "../utils/Constants";

export class Login {
    constructor(page) {
        this.page = page;
        this.userName = page.getByRole('textbox', {name : "username"});
        this.passWord = page.getByRole('textbox', {name : "password"});
        this.loginButton = page.getByRole('button', {name : "Login"});
        this.loginTitle = page.locator("//h5[text()='Login']");
        this.invalidCredentialMessage = page.locator("//p[text()='Invalid credentials']");
    }

    async gotoURL() {
        await this.page.goto('/');
    }

    async verifyLoginTitle() {
        await expect(this.loginTitle).toHaveText(MESSAGES.LOGINTITLE);
    }

    async login(username, password) {
        await this.userName.fill(username);
        await this.passWord.fill(password)
        await this.loginButton.click();
    }

    async verifyInvalidLoggedinTitle() {
        await expect(this.invalidCredentialMessage).toHaveText(MESSAGES.INVALIDCREDENTIAL);
    }


}