import {BasePage} from "../base/BasePage";
import {TableComponent} from "../components/TableComponent";

export class TablePracticePage extends BasePage {
    constructor(page) {
        super(page, 'https://lms.threadqa.ru/xpath-practice-hub/practice/data-table');
    }

    get table() {
        return new TableComponent(
            this.page.locator("//*[text()='Таблица данных']/ancestor::div[contains(@class,'group')]")
        );
    }
}