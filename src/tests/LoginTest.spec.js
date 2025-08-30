const { test } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');

test('Login to Salesforce and verify homepage', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.NavigateToLoginPage();
  await loginPage.enterUsername('zonesafe436285@agentforce.com');
  await loginPage.enterPassword('testuser123+');

  const homePage = await loginPage.clickLoginButton();
  await homePage.expectServiceVisible();
  
});