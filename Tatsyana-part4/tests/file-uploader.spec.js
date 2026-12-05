import {test} from '@playwright/test';
import {PracticeElementsPage} from '../pages/PracticeElementsPage';

test('Verify file upload', async ({page}) => {
    const practiceElementsPage = new PracticeElementsPage(page);
    await test.step('Open interactive elements page', async () => {
        await practiceElementsPage.open();
    });
    await test.step('Upload a file', async () => {
        await practiceElementsPage.fileUploader.uploadFile('test-data/Text.txt');
    });
    await test.step('Verify file upload', async () => {
        await practiceElementsPage.fileUploader.verifyUpload('Text.txt');
    });
});