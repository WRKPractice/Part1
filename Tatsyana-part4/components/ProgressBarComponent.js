import {BaseComponent} from "../base/BaseComponent";
import {expect} from "@playwright/test";

export class ProgressBarComponent extends BaseComponent {
    constructor(rootLocator) {
        super(rootLocator);
        this.progressPercentage = this.rootLocator.getByTestId('progress-percentage');
        this.progressBar = this.rootLocator.getByTestId('progress-bar');
        this.startLoadingButton = this.rootLocator.getByTestId('start-loading-button');
        this.progressStatus = this.rootLocator.getByText('Готово', { exact: true });
    }

    async start() {
        await this.startLoadingButton.click();
    }

    async verifyProgress() {
        await expect(this.progressBar).toHaveAttribute('aria-valuenow', '100');
        await expect(this.progressPercentage).toHaveText('100');
        await expect(this.progressStatus).toBeVisible();
    }
}