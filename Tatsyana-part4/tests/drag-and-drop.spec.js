import {test} from '@playwright/test';
import {PracticeElementsPage} from '../pages/PracticeElementsPage';

test('Verify drag and drop', async ({page}) => {
    const practiceElementsPage = new PracticeElementsPage(page);
    await test.step('Open interactive elements page', async () => {
        await practiceElementsPage.open();
    });
    await test.step('Drag an element', async () => {
        await practiceElementsPage.dragAndDrop.dragTo();
    });
    await test.step('Verify drag and drop result', async () => {
        await practiceElementsPage.dragAndDrop.verifyDragAndDrop();
    });
});

