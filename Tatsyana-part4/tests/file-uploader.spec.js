import {test} from '../fixtures/pages.fixture.js';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

test('Verify file upload', async ({practiceElementsPage}) => {
    const tempDir = await fs.mkdtemp(path.join(os.tmpdir(), 'pw-upload-'));

    try {
        const filePath = await test.step('Download a file', async () => {
            return await practiceElementsPage.fileUploader.downloadFile(tempDir);
        });
        await test.step('Upload a file', async () => {
            await practiceElementsPage.fileUploader.uploadFile(filePath);
        });
        await test.step('Verify file upload', async () => {
            await practiceElementsPage.fileUploader.verifyUpload(path.basename(filePath));
        });
    } finally {
        await fs.rm(tempDir, {recursive: true, force: true});
    }
});