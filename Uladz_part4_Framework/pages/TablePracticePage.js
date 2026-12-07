const { BasePage } = require('./BasePage');

const { TableComponent } = require('../components/TableComponent');

class TablePracticePage extends BasePage {
    constructor(page) {
        super(page, '/xpath-practice-hub/practice/data-table');
    }
     // Инициализируем компонент таблицы, передавая ему корневой локатор
    get table() {
        const root = this.page.locator('div')
            .filter({ has: this.page.locator('[data-testid="table-search-field"]') })
            .filter({ has: this.page.locator('[data-testid="data-table"]') })
            .first();
        return new TableComponent(root);
    }    
}

module.exports = { TablePracticePage };