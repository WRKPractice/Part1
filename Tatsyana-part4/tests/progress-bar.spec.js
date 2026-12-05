import {test} from '@playwright/test';
import {PracticeElementsPage} from '../pages/PracticeElementsPage';

test('Verify progress bar reaches 100%', async ({page}) => {
    const practiceElementsPage = new PracticeElementsPage(page);
    await test.step('Open interactive elements page', async () => {
        await practiceElementsPage.open();
    });
    await test.step('Start progress bar', async () => {
        await practiceElementsPage.progressBar.start();
    });
    await test.step('Verify progress bar completion', async () => {
        await practiceElementsPage.progressBar.verifyProgress();
    });
});

