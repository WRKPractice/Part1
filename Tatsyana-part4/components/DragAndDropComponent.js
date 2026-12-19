import {BaseComponent} from "../base/BaseComponent";
import {expect} from "@playwright/test";

export class DragAndDropComponent extends BaseComponent {
    constructor(rootLocator) {
        super(rootLocator);
        this.draggableItem = this.rootLocator.getByTestId('draggable-item');
        this.dragAndDropArea = this.rootLocator.getByTestId('drag-drop-area');
        this.dragPosition = this.rootLocator.getByTestId('drag-position');
    }

    async dragTo() {
        await this.draggableItem.dragTo(this.dragAndDropArea, {
            targetPosition: {x: 120, y: 60}
        });
    }

    async verifyDragAndDrop() {
        await expect(this.dragPosition).not.toHaveText('x=50, y=50');
    }
}