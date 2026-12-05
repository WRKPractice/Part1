const { test, expect } = require('@playwright/test');
const { TablePracticePage } = require('../pages/TablePracticePage');

test.describe('Тестирование таблицы', () => {
    let tablePage;

    test.beforeEach(async ({ page }) => {
        tablePage = new TablePracticePage(page);
        await tablePage.open();
        await tablePage.waitForLoad();
    });

    // positive
    test('Отображение всех строк по умолчанию', async () => {
        await test.step('Проверить количество строк', async () => {
            const count = await tablePage.table.getRowCount();
            expect(count).toBe(4); // На странице 4 пользователя
        });
    });

    test('Поиск по имени', async () => {
        await test.step('Вводим имя', async () => {
            await tablePage.search('Иван');
            const count = await tablePage.table.getRowCount();
            expect(count).toBe(1);
        });
    });

    test('Поиск по email', async () => {
        await test.step('Вводим email', async () => {
            await tablePage.search('cucumber@example.com');
            const count = await tablePage.table.getRowCount();
            expect(count).toBe(1);
        });
    });

    test('Очистка поиска возвращает все строки', async () => {
        await test.step('Очистка поиска', async () => {
            await tablePage.search('Мария');
            await tablePage.search(''); // Очистили
        });
        await test.step('Проверить, что вернулись все 4 строки', async () => {
            const count = await tablePage.table.getRowCount();
            expect(count).toBe(4);
        });
    });

    // negative
    test('Поиск несуществующего пользователя', async () => {
        await test.step('Ввести невалидный запрос', async () => {
            await tablePage.search('НетТакогоЧеловека999');
        });
        await test.step('Прверяем что таблица пуста', async () => {
            const count = await tablePage.table.getRowCount();
            expect(count).toBe(0);
        });
    });
});