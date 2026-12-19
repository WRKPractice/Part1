import {BaseComponent} from "../base/BaseComponent";
import {expect} from "@playwright/test";

export class TableComponent extends BaseComponent {
    constructor(rootLocator) {
        super(rootLocator);
        this.searchInput = this.rootLocator.getByTestId('table-search-field');
        this.sortButton = this.rootLocator.getByTestId('table-sort-button');
        this.clearButton = this.rootLocator.getByTestId('clear-search-button');
        this.selectAllCheckbox = this.rootLocator.getByTestId('select-all-checkbox');
        this.foundCount = this.rootLocator.locator('span', {hasText: 'Найдено:'});
        this.selectedCount = this.rootLocator.getByText(/^Выбрано:\s*\d+$/);
        this.rows = this.rootLocator.locator('tbody tr');
        this.rowCheckboxes = this.rows.locator('input[type="checkbox"]');
        this.nameCells = this.rootLocator.getByTestId(/^user-name-/);
    }

    async search(value) {
        await this.searchInput.fill(value);
    }

    async sort() {
        await this.sortButton.click();
    }

    async clearSearch() {
        await this.clearButton.click();
    }

    async selectAll() {
        await this.selectAllCheckbox.check();
    }

    async verifySearch(name) {
        await expect(this.nameCells).toHaveText(name);
    }

    async getNames() {
        return await this.nameCells.allTextContents();
    }

    async verifySort(names) {
        const sortedNames = names.toSorted().reverse();
        await expect(this.nameCells).toHaveText(sortedNames);
    }

    async verifySearchCleared() {
        await expect(this.searchInput).toBeEmpty();
    }

    async verifyRowCount(count) {
        await expect(this.rows).toHaveCount(count);
    }

    async verifyFoundCount(count) {
        await expect(this.foundCount).toHaveText(`Найдено: ${count}`);
    }

    async verifySelectedCount(count) {
        await expect(this.selectedCount).toHaveText(`Выбрано:${count}`);
    }

    async verifyAllSelected() {
        await expect(this.rowCheckboxes.first()).toBeVisible();
        const checkboxes = await this.rowCheckboxes.all();
        for (const checkbox of checkboxes) {
            await expect(checkbox).toBeChecked();
        }
    }
}