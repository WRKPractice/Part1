const { BaseComponent } = require('./BaseComponent');

class TableComponent extends BaseComponent {
    constructor(rootLocator) {
        // <table data-testid="data-table">
        super(rootLocator);
        // ищем tr, у которых data-testid начинается на "table-row-"
        this.rows = this.root.locator('tr[data-testid^="table-row-"]');
        // Поле поиска и счетчик
        this.searchInput = this.root.locator('[data-testid="table-search-field"]'); 
        // span, который содержит текст "Найдено"
        this.foundCounter = this.root.locator('span', { hasText: 'Найдено' }); 
    }
    // поиск по таблице
    async search(text) {
        await this.searchInput.fill(text);
    }
    async getFoundCountText() {
        return await this.foundCounter.innerText();
    }
    async getRowCount() {
        return await this.rows.count();
    }
}

module.exports = { TableComponent };