
const { test, expect } = require('./fixtures');
const { createTempFile } = require('./txt-fixturest');

test.describe('Тестирование страницы Practice Elements', () => {

    test('Тест прогресс-бара', async ({ practicePage }) => {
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

    test('Drag and Drop', async ({ practicePage }) => {
        await test.step('Перетащить элемент в дроп-зону', async () => {
            await practicePage.dragAndDrop.dragItemToZone();
        });

        await test.step('Проверить, что координаты изменились', async () => {
            await expect(practicePage.dragAndDrop.positionDisplay).toContainText('x=');
        });
    });

    test('Загрузка файла', async ({ practicePage }) => {
        await test.step('Загрузить текстовый файл', async () => {
            const filePath = createTempFile();
            await practicePage.fileUploader.uploadFile(filePath);
        });

        await test.step('Проверить сообщение об успешной загрузке', async () => {
            await expect(practicePage.fileUploader.fileInfo).toContainText('test.txt');
        });
    });
});