const { BasePage } = require('./BasePage');

const { TableComponent } = require('../components/TableComponent');

class TablePracticePage extends BasePage {
    constructor(page) {
        super(page, 'https://lms.threadqa.ru/xpath-practice-hub/practice/data-table');
        // Инициализируем компонент таблицы, передавая ему корневой локатор
        this.table = new TableComponent(page.locator('[data-testid="data-table"]')); 
        // Поле поиска и счетчик
        this.searchInput = page.locator('[data-testid="table-search-field"]'); 
        // span, который содержит текст "Найдено"
        this.foundCounter = page.locator('xpath=//span[contains(text(), "Найдено")]'); 
    }
    // поиск по таблице
    async search(text) {
        await this.searchInput.fill(text);
    }

    async getFoundCountText() {
        return await this.foundCounter.innerText();
    }
}

module.exports = { TablePracticePage };