const fs = require('fs');
const os = require('os');
const path = require('path');

function createTempFile() {
    // путь + темп-папка
    const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'pw-upload-'));
    // Формируем путь к файлу внутри этой папки
    const filePath = path.join(tempDir, 'test.txt');
    // Создаем сам файл
    fs.writeFileSync(filePath, '1234');
    
    return filePath;
}

module.exports = { createTempFile };