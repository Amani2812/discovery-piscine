import fs from 'fs';

if (process.argv.length < 3) {
  console.error('Please provide the file name as a command line argument.');
  process.exit(1);
}

const fileName = process.argv[2];

fs.readFile(fileName, 'utf8', (err, data) => {
  if (err) {
    console.error(`Error reading file: ${err.message}`);
    process.exit(1);
  }

  const decipheredContent = decipherVeryDisco(data);
  console.log(decipheredContent);
});

function decipherVeryDisco(content) {
  return content.split('').reverse().join('').split('').reverse().join('');
}
