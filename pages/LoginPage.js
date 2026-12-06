export class Login {
    constructor(page) {
        this.page = page;
        this.userName = page.getByRole('textbox', {name : "username"});
        this.passWord = page.getByRole('textbox', {name : "password"});
        this.loginButton = page.getByRole('button', {name : "Login"});
    }

    async gotoURL() {
        await this.page.goto('/');
    }

    async login(username, password) {
        await this.userName.fill(username);
        await this.passWord.fill(password)
        await this.loginButton.click();
    }
}