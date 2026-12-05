const { BaseComponent } = require('./BaseComponent');

class TableComponent extends BaseComponent {
    constructor(rootLocator) {
        // <table data-testid="data-table">
        super(rootLocator);
        
        // ищем tr, у которых data-testid начинается на "table-row-"
        this.rows = this.root.locator('tr[data-testid^="table-row-"]');
    }
    async getRowCount() {
        return await this.rows.count();
    }
}

module.exports = { TableComponent };