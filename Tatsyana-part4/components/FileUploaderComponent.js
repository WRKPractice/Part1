import {BaseComponent} from "../base/BaseComponent";
import {expect} from "@playwright/test";

export class FileUploaderComponent extends BaseComponent {
    constructor(rootLocator) {
        super(rootLocator);
        this.fileUploadInput = this.rootLocator.getByTestId('file-input');
        this.fileInfo = this.rootLocator.getByTestId('file-info');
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