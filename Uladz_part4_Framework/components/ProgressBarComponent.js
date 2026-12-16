const { BaseComponent } = require('./BaseComponent');

class ProgressBarComponent extends BaseComponent {
    constructor(rootLocator) {
        super(rootLocator);
    
        this.startButton = this.root.locator('[data-testid="start-loading-button"]');
        this.progressBar = this.root.locator('[data-testid="progress-bar"]');
        this.statusBar = this.root.locator('xpath=.//span[contains(text(), "Готово")]');
    }
    async start() {
        await this.startButton.click();
    }
    async getProgressValue() {
        return await this.progressBar.getAttribute('aria-valuenow');
    }
    async getStatus() {
        return await this.statusBar.innerText();
    }
}

module.exports = { ProgressBarComponent };