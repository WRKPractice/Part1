import {test} from '../fixtures/pages.fixture.js';

test('Verify progress bar reaches 100%', async ({practiceElementsPage}) => {
    await test.step('Start progress bar', async () => {
        await practiceElementsPage.progressBar.start();
    });
    await test.step('Verify progress bar completion', async () => {
        await practiceElementsPage.progressBar.verifyProgress();
    });
});

