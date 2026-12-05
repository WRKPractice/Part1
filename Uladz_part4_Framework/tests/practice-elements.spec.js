const { test, expect } = require('@playwright/test');
const { PracticeElementsPage } = require('../pages/PracticeElementsPage');

test.describe('Тестирование страницы Practice Elements', () => {
    let practicePage;

    // выполняется перед каждым тестом 
    test.beforeEach(async ({ page }) => {
        practicePage = new PracticeElementsPage(page);
        await practicePage.open();
        await practicePage.waitForLoad();
    });

    test('Тест прогресс-бара', async () => {
        await test.step('Запустить прогресс-бар', async () => {
            await practicePage.progressBar.start();
        });

        await test.step('Дождаться 100% и проверить статус', async () => {
            // используем aria-valuenow 
            await expect(practicePage.progressBar.progressBar)
                .toHaveAttribute('aria-valuenow', '100', { timeout: 10000 });
            // Проверяем текст статуса
            await expect(practicePage.progressBar.statusBar)
                .toHaveText('Готово');
        });
    });

    test('Drag and Drop', async () => {
        await test.step('Перетащить элемент в дроп-зону', async () => {
            await practicePage.dragAndDrop.dragItemToZone();
        });

        await test.step('Проверить, что координаты изменились', async () => {
            await expect(practicePage.dragAndDrop.positionDisplay).toContainText('x=');
        });
    });

    test('Загрузка файла', async () => {
        await test.step('Загрузить текстовый файл', async () => {
            await practicePage.fileUploader.uploadFile('test.txt'); 
        });

        await test.step('Проверить сообщение об успешной загрузке', async () => {
            await expect(practicePage.fileUploader.fileInfo).toContainText('test.txt');
        });
    });
});