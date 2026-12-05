class BaseComponent {
    constructor(rootLocator) {
        this.root = rootLocator; 
    }
    async isVisible() {
        return await this.root.isVisible();
    }
}
module.exports = { BaseComponent };