const { BaseComponent } = require('./BaseComponent');

class FileUploaderComponent extends BaseComponent {
    constructor(rootLocator) {
        super(rootLocator);
        this.fileInput = this.root.locator('input[type="file"]');
        this.fileInfo = this.root.locator('[data-testid="file-info"]');
    }

    async uploadFile(filePath) {
        await this.fileInput.setInputFiles(filePath);
    }

    async getFileInfoText() {
        return await this.fileInfo.innerText();
    }
}

module.exports = { FileUploaderComponent };