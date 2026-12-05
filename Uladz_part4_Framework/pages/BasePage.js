class BasePage {
    constructor(page, url) {
        this.page = page;
        this.url = url;
    }
    async open() {
        await this.page.goto(this.url);
    }
    async getTitle() {
        return await this.page.title();
    }
    async reload() {
        await this.page.reload();
    }
    async waitForLoad() {
        await this.page.waitForLoadState('domcontentloaded');
    }
}
module.exports = { BasePage };