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
        await expect(tablePage.table.rows).toHaveCount(4); 
        });
    });

    test('Поиск по имени', async () => {
        await test.step('Вводим имя', async () => {
            await tablePage.search('Иван');
            await expect(tablePage.table.rows).toHaveCount(1);
        });
    });

    test('Поиск по email', async () => {
        await test.step('Вводим email', async () => {
            await tablePage.search('cucumber@example.com');
            await expect(tablePage.table.rows).toHaveCount(1);
        });
    });

    test('Очистка поиска возвращает все строки', async () => {
        await test.step('Очистка поиска', async () => {
            await tablePage.search('Мария');
            await tablePage.search('');
        });
        await test.step('Проверить, что вернулись все 4 строки', async () => {
            await expect(tablePage.table.rows).toHaveCount(4); 
        });
    });

    // negative
    test('Поиск несуществующего пользователя', async () => {
        await test.step('Ввести невалидный запрос', async () => {
            await tablePage.search('НетТакогоЧеловека999');
        });
        await test.step('Прверяем что таблица пуста', async () => {
            await expect(tablePage.table.rows).toHaveCount(0);
        });
    });
});