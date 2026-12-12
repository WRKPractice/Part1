import {test as base} from '@playwright/test';
import {PracticeElementsPage} from '../pages/PracticeElementsPage.js';
import {TablePracticePage} from '../pages/TablePracticePage.js';

export const test = base.extend({
    practiceElementsPage: async ({page}, use) => {
        const practiceElementsPage = new PracticeElementsPage(page);
        await practiceElementsPage.open();
        await use(practiceElementsPage);
    },
    tablePracticePage: async ({page}, use) => {
        const tablePracticePage = new TablePracticePage(page);
        await tablePracticePage.open();
        await use(tablePracticePage);
    }
});