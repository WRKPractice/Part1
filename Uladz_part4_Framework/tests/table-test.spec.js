
const { test, expect } = require('./fixtures');

test.describe('Тестирование таблицы', () => {

    // positive
    test('Отображение всех строк по умолчанию', async ({ tablePage }) => {
        await test.step('Проверить количество строк', async () => {
        await expect(tablePage.table.rows).toHaveCount(4); 
        });
    });

    test('Поиск по имени', async ({ tablePage }) => {
        await test.step('Вводим имя', async () => {
            await tablePage.table.search('Иван')
            await expect(tablePage.table.rows).toHaveCount(1);
        });
    });

    test('Поиск по email', async ({ tablePage }) => {
        await test.step('Вводим email', async () => {
            await tablePage.table.search('cucumber@example.com');
            await expect(tablePage.table.rows).toHaveCount(1);
        });
    });

    test('Очистка поиска возвращает все строки', async ({ tablePage }) => {
        await test.step('Очистка поиска', async () => {
            await tablePage.table.search('Мария');
            await tablePage.table.search('');
        });
        await test.step('Проверить, что вернулись все 4 строки', async () => {
            await expect(tablePage.table.rows).toHaveCount(4); 
        });
    });

    // negative
    test('Поиск несуществующего пользователя', async ({ tablePage }) => {
        await test.step('Ввести невалидный запрос', async () => {
            await tablePage.table.search('НетТакогоЧеловека999');
        });
        await test.step('Прверяем что таблица пуста', async () => {
            await expect(tablePage.table.rows).toHaveCount(0);
        });
    });
});