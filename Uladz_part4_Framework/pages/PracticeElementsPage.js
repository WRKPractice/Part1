const { BasePage } = require('./BasePage');
const { ProgressBarComponent } = require('../components/ProgressBarComponent');
const { DragAndDropComponent } = require('../components/DragAndDropComponent');
const { FileUploaderComponent } = require('../components/FileUploaderComponent');

class PracticeElementsPage extends BasePage {
    constructor(page) {
        super(page, 'https://lms.threadqa.ru/xpath-practice-hub/practice/interactive-elements');

    }
    get progressBar() {
        const root = this.page.locator('div')
            .filter({ hasText: 'Прогресс и загрузка' })
            .filter({ has: this.page.locator('[data-testid="progress-bar"]') })
            .last();
        return new ProgressBarComponent(root);
    }

    get dragAndDrop() {
        const root = this.page.locator('div')
            .filter({ hasText: 'Перетаскивание' })
            .filter({ has: this.page.locator('[data-testid="drag-drop-area"]') })
            .last();
        return new DragAndDropComponent(root);
    }

    get fileUploader() {
        const root = this.page.locator('div')
            .filter({ hasText: 'Загрузка файлов' })
            .filter({ has: this.page.locator('input[type="file"]') })
            .last();
        return new FileUploaderComponent(root);
    }
}

module.exports = { PracticeElementsPage };