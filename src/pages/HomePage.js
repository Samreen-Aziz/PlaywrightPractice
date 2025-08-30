const {expect} =  require('@playwright/test');
class HomePage{
    constructor(page){
        this.page = page;
        //this.serviceTitleSelector = page.getByTitle('Service');
    }
    async expectServiceVisible() {
        // await this.page.waitForLoadState('domcontentloaded'); 
        await expect(this.page).toHaveURL('https://orgfarm-8887e2cc35-dev-ed.develop.lightning.force.com/lightning/page/home');
  }
  
}
module.exports = { HomePage };
