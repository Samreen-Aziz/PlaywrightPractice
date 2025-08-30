class LoginPage{
    constructor(page){
        this.page = page;
        this.usernameInputSelector = '#username';
        this.passwordInputSelector = '#password';
        this.loginButtonSelector = '#Login';
    }
    async NavigateToLoginPage(){
        await this.page.goto('/');
    }
    async enterUsername(username) {
    await this.page.fill(this.usernameInputSelector, username);
  }

  async enterPassword(password) {
    await this.page.fill(this.passwordInputSelector, password);
  }

  async clickLoginButton() {
    try {
      await this.page.click(this.loginButtonSelector);
      // Return HomePage object (page object chaining)
      const { HomePage } = require('./HomePage');
      return new HomePage(this.page);
    } catch (err) {
      console.error("Login failed: ", err);
      throw err;
    }
  }
}

module.exports = { LoginPage };

