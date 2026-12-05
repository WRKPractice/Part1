import {test} from '@playwright/test';
import {TablePracticePage} from "../pages/TablePracticePage";

let tablePracticePage;

test.beforeEach(async ({page}) => {
    tablePracticePage = new TablePracticePage(page);
    await test.step('Open table', async () => {
        await tablePracticePage.open();
    })
})
test('Search for users by name', async () => {
    await test.step('Search for a user by name', async () => {
        await tablePracticePage.table.search('Иван Петров');
    });
    await test.step('Verify search results', async () => {
        await tablePracticePage.table.verifySearch('Иван Петров');
        await tablePracticePage.table.verifyRowCount(1);
        await tablePracticePage.table.verifyFoundCount(1);
    });
});

test('Sort users by name', async () => {
    await tablePracticePage.table.verifyRowCount(4);
    const names = await tablePracticePage.table.getNames();
    await test.step('Sort users by name', async () => {
        await tablePracticePage.table.sort();
    });
    await test.step('Verify sorting by name', async () => {
        await tablePracticePage.table.verifySort(names);
    });
});

test('Select all users', async () => {
    await test.step('Select all users', async () => {
        await tablePracticePage.table.selectAll();
    });

    await test.step('Verify all users are selected', async () => {
        await tablePracticePage.table.verifyAllSelected();
        await tablePracticePage.table.verifySelectedCount(4);
    });
});

test('Clear search', async () => {
    await test.step('Search for a user', async () => {
        await tablePracticePage.table.search('Иван Петров');
        await tablePracticePage.table.verifyRowCount(1);
    });
    await test.step('Clear search', async () => {
        await tablePracticePage.table.clearSearch();
    });
    await test.step('Verify search cleared', async () => {
        await tablePracticePage.table.verifySearchCleared();
        await tablePracticePage.table.verifyRowCount(4);
        await tablePracticePage.table.verifyFoundCount(4);
    });
});

test('Search for a non-existent user', async () => {
    await test.step('Search for a non-existent user', async () => {
        await tablePracticePage.table.search('Петр Иванов');
    });
    await test.step('Verify no search results', async () => {
        await tablePracticePage.table.verifyRowCount(0);
        await tablePracticePage.table.verifyFoundCount(0);
    });
});
