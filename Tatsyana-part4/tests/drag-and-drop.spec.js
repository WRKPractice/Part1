import {test} from '../fixtures/pages.fixture.js';

test('Verify drag and drop', async ({practiceElementsPage}) => {
    await test.step('Drag an element', async () => {
        await practiceElementsPage.dragAndDrop.dragTo();
    });
    await test.step('Verify drag and drop result', async () => {
        await practiceElementsPage.dragAndDrop.verifyDragAndDrop();
    });
});

