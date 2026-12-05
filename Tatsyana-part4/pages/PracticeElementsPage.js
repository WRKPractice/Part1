import {BasePage} from "../base/BasePage";
import {ProgressBarComponent} from '../components/ProgressBarComponent';
import {DragAndDropComponent} from '../components/DragAndDropComponent';
import {FileUploaderComponent} from '../components/FileUploaderComponent';

export class PracticeElementsPage extends BasePage {
    constructor(page) {
        super(page, 'https://lms.threadqa.ru/xpath-practice-hub/practice/interactive-elements');
    }

    get dragAndDrop() {
        return new DragAndDropComponent(
            this.page.locator("//*[text()='Перетаскивание']/ancestor::div[contains(@class,'group')]")
        );
    }

    get fileUploader() {
        return new FileUploaderComponent(
            this.page.locator("//*[text()='Загрузка файлов']/ancestor::div[contains(@class,'group')]")
        );
    }

    get progressBar() {
        return new ProgressBarComponent(
            this.page.locator("//*[text()='Прогресс и загрузка']/ancestor::div[contains(@class,'group')]")
        );
    }
}