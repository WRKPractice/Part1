const { test: base, expect } = require('@playwright/test');
const { TablePracticePage } = require('../pages/TablePracticePage');
const { PracticeElementsPage } = require('../pages/PracticeElementsPage');

export const test = base.extend({
    tablePage: async ({ page }, use) => {
        const tablePage = new TablePracticePage(page);
        await tablePage.open();
        await use(tablePage);
    },
    practicePage: async ({ page }, use) => {
        const practicePage = new PracticeElementsPage(page);
        await practicePage.open();
        await use(practicePage);
    },
});

export { expect };