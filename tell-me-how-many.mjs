import fs from 'fs'
import path from 'path'

const directoryPath = process.argv[2] || '.';
fs.readdir(directoryPath, (err, files) => {
    if (err) {
        console.error(`Error reading directory:${err.message}`);
        return;
    }
    const numberOfEntries = files.length;
    console.log(`Number of entries in "${directoryPath}": ${numberOfEntries}`);
});