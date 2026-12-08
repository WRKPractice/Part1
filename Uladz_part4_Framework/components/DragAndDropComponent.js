const { BaseComponent } = require('./BaseComponent');

class DragAndDropComponent extends BaseComponent {
    constructor(rootLocator) {
        super(rootLocator);
        this.dragItem = this.root.locator('div[draggable="true"]');
        this.dropZone = this.root.locator('[data-testid="drag-drop-area"]');
        this.positionDisplay = this.root.locator('[data-testid="drag-position"]');
    }

    async dragItemToZone() {
        await this.dragItem.dragTo(this.dropZone);
    }

    async getPositionText() {
        return await this.positionDisplay.innerText();
    }
}

module.exports = { DragAndDropComponent }; 