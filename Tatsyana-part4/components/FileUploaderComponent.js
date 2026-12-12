import {BaseComponent} from "../base/BaseComponent";
import {expect} from "@playwright/test";
import path from 'node:path';

export class FileUploaderComponent extends BaseComponent {
    constructor(rootLocator) {
        super(rootLocator);
        this.fileUploadInput = this.rootLocator.getByTestId('file-input');
        this.fileInfo = this.rootLocator.getByTestId('file-info');
        this.downloadButton = this.rootLocator.getByTestId('file-download-button');
    }

    async downloadFile(tempDir) {
        const downloadPromise = this.rootLocator.page().waitForEvent('download');
        await this.downloadButton.click();
        const download = await downloadPromise;

        const fileName = download.suggestedFilename();
        const filePath = path.join(tempDir, fileName);
        await download.saveAs(filePath);
        return filePath;
    }

    async uploadFile(filePath) {
        await this.fileUploadInput.setInputFiles(filePath);
    }

    async verifyUpload(fileName) {
        await expect(this.fileInfo).toBeVisible();
        await expect(this.fileInfo).toContainText('Файл выбран');
        await expect(this.fileInfo).toContainText(fileName);
    }
}