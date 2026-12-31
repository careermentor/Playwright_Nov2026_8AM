export class LoginPage
{
    constructor(page)
    {
        this.page=page;
        this.username_textfield = page.locator("#user-name");
        this.password_textfield = page.locator("#password");
        this.login_button = page.locator("#login-button");
    }

    async loginToApplication(username, password)
    {
       await this.username_textfield.fill(username);
       await this.password_textfield.fill(password);
       await this.login_button.click();
    }

}